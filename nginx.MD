* Crie ou edite o arquivo de configuração para o domínio. 
* Normalmente, as configurações ficam em /etc/nginx/sites-available/.

bash
Copiar código
``bash

``
### File configs
``json
// open folder to create a new config website
//  sudo nano /etc/nginx/sites-available/axdrass.pro
// link to enabled
// sudo ln -s /etc/nginx/sites-available/axdrass.pro /etc/nginx/sites-enabled/
// for api
server {
    listen 80;
    server_name axdrass.pro www.axdrass.pro;

    location / {
        proxy_pass http://127.0.0.1:8080/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
// sudo ln -s /etc/nginx/sites-available/stockes.axdrass.pro /etc/nginx/sites-enabled/
// sudo nano /etc/nginx/sites-available/hub.axdrass.pro
server {
    listen 80;
    server_name streaming.axdrass.pro www.streaming.axdrass.pro;

    location / {
        proxy_pass http://127.0.0.1:8600/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
// for stocks sudo ln -s /etc/nginx/sites-available/hub.axdrass.pro /etc/nginx/sites-enabled/
// sudo nano /etc/nginx/sites-available/hub.axdrass.pro
server {
    listen 80;
    server_name hub.axdrass.pro www.hub.axdrass.pro;

    location / {
        proxy_pass http://127.0.0.1:8085/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

// cofig
certificate: This certificate expires on 2025-04-21.

/etc/letsencrypt/live/api.axdrass.pro/fullchain.pem
/etc/letsencrypt/live/api.axdrass.pro/privkey.pem
//
/etc/letsencrypt/live/stockes.axdrass.pro/fullchain.pem
/etc/letsencrypt/live/stockes.axdrass.pro/privkey.pem
//
/etc/letsencrypt/live/axdrass.pro/fullchain.pem
/etc/letsencrypt/live/axdrass.pro/privkey.pem
//
sudo systemctl restart nginx
sudo nginx -t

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
ssh -i "demo-paris-ec2.pem" root@ec2-51-44-96-116.eu-west-3.compute.amazonaws.com
``
### Crie um link simbólico para ativar a configuração:

``bash
sudo ln -s  /etc/nginx/sites-available/inomarket.online /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/account.inomarkte.online /etc/nginx/sites-enabled/
``
* Teste a configuração para garantir que está correta:

Copiar código
``bash
sudo nginx -t
``
Reinicie o Nginx para aplicar as alterações:

``bash
sudo systemctl restart nginx
``


# Passos para Configurar HTTPS com Let's Encrypt e Nginx
## 1. Certifique-se de que o Domínio Aponta para o Servidor
Verifique se inomarket.online já está apontando para o IP público do seu servidor. Você pode usar o comando ping inomarket.online para confirmar.

### 2. Instale o Certbot e o Plugin para Nginx
No seu servidor, execute os comandos abaixo para instalar o Certbot:

``bash
sudo apt update
sudo apt install certbot python3-certbot-nginx
``
###
`` bash
sudo certbot --nginx -d inomarket.online -d www.inomarket.online
``