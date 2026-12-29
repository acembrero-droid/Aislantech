-- `clave` es la huella SHA-256 de la clave de acceso, nunca la clave.
CREATE TABLE almacenes (clave TEXT PRIMARY KEY, version INTEGER NOT NULL, op TEXT NOT NULL, datos TEXT NOT NULL, cambiado TEXT NOT NULL);
