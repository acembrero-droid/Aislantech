// Mejora del trazador (three-gpu-pathtracer 0.0.28): en cada rebote elige la luz según lo que puede aportar a ese punto, y no a suertes.
// Se divide por la probabilidad con que se ha elegido, también en las luces que se encuentran por rebote: la imagen final es la misma, con menos grano.
// Se aplica sobre el código del trazador al crearlo, sin tocar el archivo de vendor/. Si otra versión no encaja, se queda como viene.
const APORTE = `
	vec3 normalPrevia = vec3( 0.0 );

	// lo que daría la luz 'l' en un punto si nada la tapara. Nunca cero del todo si podría llegar algo
	float aporteLuz( uint l, vec3 o, vec3 n ) {

		Light x = readLightInfo( lights.tex, l );
		float brillo = luminance( x.color ) * x.intensity;

		if ( x.type == RECT_AREA_LIGHT_TYPE || x.type == CIRC_AREA_LIGHT_TYPE ) {

			vec3 d = x.position - o;
			float d2 = dot( d, d );
			d /= sqrt( max( d2, 1e-8 ) );
			float cl = dot( normalize( cross( x.u, x.v ) ), d );
			if ( cl <= 0.0 ) return 0.0;		// detrás de la luz: no llega nada
			return brillo * x.area * ( cl + 0.02 ) * ( max( dot( n, d ), 0.0 ) + 0.1 ) / ( d2 + 0.3 * x.area );

		}

		if ( x.type == DIR_LIGHT_TYPE ) {

			// el sol entra por las ventanas, y cada ventana lleva su panel de luz: si la línea hacia el sol no cruza ninguno, casi seguro que hay pared
			float cs = dot( n, x.u ), paso = 0.04;
			if ( cs <= 0.0 ) return brillo * 1e-3;
			for ( uint i = 0u; i < lights.count; i ++ ) {

				Light p = readLightInfo( lights.tex, i );
				vec3 m = normalize( cross( p.u, p.v ) );
				float dist;
				if ( p.type == RECT_AREA_LIGHT_TYPE && dot( m, x.u ) > 0.0 && intersectsRectangle( p.position, m, p.u / dot( p.u, p.u ), p.v / dot( p.v, p.v ), o, x.u, dist ) ) { paso = 1.0; break; }

			}
			return brillo * ( cs + 0.02 ) * paso;

		}

		return brillo;

	}

	float probLuz( uint l, vec3 o, vec3 n ) {

		float t = 0.0, a = 0.0;
		for ( uint i = 0u; i < lights.count; i ++ ) { float w = aporteLuz( i, o, n ); t += w; if ( i == l ) a = w; }
		return t > 0.0 ? a / t : 0.0;

	}

	// índice y probabilidad; 'r' sale repartido otra vez entre 0 y 1
	uint eligeLuz( vec3 o, vec3 n, inout float r, out float prob ) {

		float t = 0.0;
		for ( uint i = 0u; i < lights.count; i ++ ) t += aporteLuz( i, o, n );
		prob = 0.0;
		if ( t <= 0.0 ) return 0u;
		float x = r * t, w = 0.0;
		uint l = 0u;
		for ( uint i = 0u; i < lights.count; i ++ ) { float k = aporteLuz( i, o, n ); if ( k <= 0.0 ) continue; l = i; w = k; if ( x < k ) break; x -= k; }
		prob = w / t;
		return l;

	}

`;
export const CAMBIOS = [
  ['vec3 directLightContribution(', APORTE + '\tvec3 directLightContribution('],
  ['LightRecord lightRec = randomLightSample( lights.tex, iesProfiles, lights.count, rayOrigin, rand3( 6 ) );', `vec3 suerte = rand3( 6 );
			float prob;
			uint cual = eligeLuz( rayOrigin, surf.normal, suerte.x, prob );
			suerte.x = ( float( cual ) + 0.5 ) / float( lights.count );
			LightRecord lightRec = randomLightSample( lights.tex, iesProfiles, lights.count, rayOrigin, suerte );
			prob *= float( lights.count );
			if ( prob <= 0.0 ) lightRec.pdf = 0.0;`],
  ['float lightPdf = lightRec.pdf / lightsDenom;', 'float lightPdf = lightRec.pdf * prob / lightsDenom;'],
  ['misHeuristic( scatterRec.pdf, lightRec.pdf / lightsDenom )', 'misHeuristic( scatterRec.pdf, lightRec.pdf * probLuz( i, ray.origin, normalPrevia ) * float( lights.count ) / lightsDenom )'],
  ['gl_FragColor.rgb += directLightContribution( - ray.direction, surf, state, hitPoint );', 'gl_FragColor.rgb += directLightContribution( - ray.direction, surf, state, hitPoint );\n\t\t\t\t\t\tnormalPrevia = surf.normal;'],
];
/** `m`: material del trazador, antes de compilarse. Devuelve si se ha podido aplicar. */
export function afinar(m) {
  let f = m?.fragmentShader; if (typeof f !== 'string') return false; for (const [a, b] of CAMBIOS) { if (f.split(a).length !== 2) return false; f = f.replace(a, () => b); }
  m.fragmentShader = f; m.needsUpdate = true; return true;
}
