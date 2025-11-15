const {Builder, By, Key, until} = require('selenium-webdriver');

async function acessarSauceDemo() {
    // 1. Inicializa o navegador Chrome
    let driver = await new Builder().forBrowser('chrome').build();
    
    try {
        // 2. Navega para a nova URL
        await driver.get('https://www.saucedemo.com/');
        
        // --- Captura de Elemento para Estudo ---
        
        // Aguarda até que um elemento específico (o campo de usuário) seja carregado.
        // O campo de usuário nesta página tem o ID 'user-name'.
        await driver.wait(until.elementLocated(By.id('user-name')), 5000);

        // 2. Localiza o campo de entrada do Usuário usando o ID ('user-name') e armazena no objeto 'usernameField'
        let usernameField = await driver.findElement(By.id('user-name'));
        
        // 3. Digita o usuário padrão ('standard_user') no campo que acabamos de encontrar
        await usernameField.sendKeys('standard_user');
        
        // 4. Pausa para você ver a página aberta
       // console.log("Página Saucedemo acessada e campo de usuário encontrado!");
        await driver.sleep(4000); 
        
        // --- Próxima etapa seria Logar ---
// 4. Localiza o campo de entrada da Senha usando o ID ('password')
        let passwordField = await driver.findElement(By.id('password'));
        
        // Digita a senha padrão ('secret_sauce') no campo de senha
        await passwordField.sendKeys('secret_sauce');
        
        // --- Etapa Clicar no Botão ---
        
        // Localiza o botão de Login usando o ID ('login-button')
        let loginButton = await driver.findElement(By.id('login-button'));
        
        // Simula um clique no botão
        await loginButton.click();
        
        // --- Etapa 4: Confirmação do Login ---
        
        //  O script espera até que a página de produtos carregue. 
        // Ele aguarda que o elemento principal da nova página (a lista de produtos, ID 'inventory_container') seja encontrado.
         await driver.wait(until.elementLocated(By.id('inventory_container')), 5000);

        // Combina a condição (elementLocated) com o localizador (By.className)
         await driver.wait(until.elementLocated(By.className('shopping_cart_link')), 5000);
        //Confirmação: Mostra a mensagem no console imediatamente após o sucesso
         console.log("SUCCESSO: O carrinho de compras foi encontrado na página de inventário.");
         await driver.sleep(7000); // pausa para ver a página de inventário carregada

        console.log("Login realizado com sucesso! O script está na página de inventário.");

        
    } finally {
        // Fecha o navegador
        await driver.quit();
    }
}

// Executa o teste
acessarSauceDemo();