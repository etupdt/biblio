
CREATE DATABASE biblio;

CREATE USER 'biblio'@'%' IDENTIFIED BY 'password';

GRANT ALL PRIVILEGES ON biblio.* TO 'biblio'@'%' IDENTIFIED BY 'password';

DROP USER 'root'@'%';

FLUSH PRIVILEGES;

SELECT * from information_schema.USERS;
