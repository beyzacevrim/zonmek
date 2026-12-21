#!/bin/sh
# İlk açılışta çalışır: uygulama için yalnızca kendi veritabanına yetkili kullanıcı oluşturur.
set -e
mongosh --quiet -u "$MONGO_INITDB_ROOT_USERNAME" -p "$MONGO_INITDB_ROOT_PASSWORD" --authenticationDatabase admin <<JS
db = db.getSiblingDB('${MONGO_APP_DB}');
db.createUser({ user: '${MONGO_APP_USER}', pwd: '${MONGO_APP_PASSWORD}', roles: [{ role: 'readWrite', db: '${MONGO_APP_DB}' }] });
JS
