FROM composer:2 AS composer
FROM php:8.5-fpm-alpine
RUN apk add --no-cache libpq libzip unzip git icu-libs \
    && apk add --no-cache --virtual .build-deps $PHPIZE_DEPS postgresql-dev libzip-dev icu-dev \
    && docker-php-ext-install -j4 pdo_pgsql pcntl bcmath zip intl \
    && apk del .build-deps
COPY --from=composer /usr/bin/composer /usr/local/bin/composer
WORKDIR /var/www/html
