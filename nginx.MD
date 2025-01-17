* Crie ou edite o arquivo de configuração para o domínio. 
* Normalmente, as configurações ficam em /etc/nginx/sites-available/.

bash
Copiar código
``bash
sudo nano /etc/nginx/sites-available/inomarket.online
``
### File configs
``json
server {
    listen 80;
    server_name inomarket.online www.inomarket.online;
    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
    error_page 500 502 503 504 /50x.html;
    location = /50x.html {
        root /usr/share/nginx/html;
    }
}
//  sudo nano /etc/nginx/sites-available/account.inomarkte.online
server {
    listen 80;
    server_name account.inomarket.online;
    location / {
        proxy_pass http://127.0.0.1:8080/accounts;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    error_page 500 502 503 504 /50x.html;
    location = /50x.html {
        root /usr/share/nginx/html;
    }
}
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