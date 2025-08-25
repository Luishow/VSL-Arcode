# Instruções para integração da VSL no site arcodegg.com

Este documento contém as instruções necessárias para integrar a página VSL desenvolvida no site www.arcodegg.com.

## Arquivos gerados

Após executar o comando `npm run build`, foram gerados os seguintes arquivos na pasta `dist`:

- `index.html` - O arquivo HTML principal
- Pasta `assets/` - Contém todos os recursos estáticos (JS, CSS, imagens)

## Passos para integração

### 1. Criar a pasta no servidor

Crie uma pasta chamada `vsl` na raiz do domínio www.arcodegg.com.

### 2. Fazer upload dos arquivos

Faça upload de todos os arquivos e pastas dentro da pasta `dist` para a pasta `vsl` no servidor. A estrutura final deve ser:

```
www.arcodegg.com/
└── vsl/
    ├── index.html
    └── assets/
        ├── index-[hash].js
        ├── index-[hash].css
        └── logoarcode-[hash].png
```

### 3. Verificar o .htaccess (para Apache)

Se o site utiliza Apache como servidor web, crie ou edite um arquivo `.htaccess` na pasta `vsl/` com o seguinte conteúdo:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /vsl/
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /vsl/index.html [L]
</IfModule>
```

Este arquivo garantirá que todas as rotas dentro de `/vsl/` sejam corretamente direcionadas para o React Router.

### 4. Configurações para Nginx (se aplicável)

Se o site utiliza Nginx, adicione a seguinte configuração ao arquivo de configuração do site:

```nginx
location /vsl {
    alias /caminho/para/www.arcodegg.com/vsl;
    try_files $uri $uri/ /vsl/index.html;
}
```

### 5. Testando a integração

Após concluir a integração, acesse www.arcodegg.com/vsl no navegador para verificar se a página está funcionando corretamente.

## Solução de problemas

### Erro 404 em arquivos JS/CSS

Se enfrentar erros 404 nos arquivos JS ou CSS, verifique:

1. Se todos os arquivos foram corretamente enviados para o servidor
2. Se os caminhos no arquivo HTML estão corretos
3. Se há algum problema de permissão que impede o acesso aos arquivos

### Problemas de roteamento

Se a navegação não funcionar corretamente:

1. Confirme que o arquivo `.htaccess` ou configuração do Nginx está correto
2. Verifique se o React Router está usando o modo HashRouter (já aplicado neste projeto)

## Atualização do conteúdo

Para atualizar o conteúdo no futuro:

1. Faça as alterações necessárias no código-fonte
2. Execute `npm run build` novamente
3. Substitua todos os arquivos na pasta `vsl/` pelos novos arquivos gerados na pasta `dist/`

---

Em caso de dúvidas ou problemas, entre em contato com o desenvolvedor responsável. 