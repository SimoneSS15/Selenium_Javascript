const {Builder, By, Key, until} = require('selenium-webdriver');

async function exemplo() {
    // Inicializa o navegador Chrome
    let driver = await new Builder().forBrowser('chrome').build();
    
    try {
        // Navega até o Google
        await driver.get('https://www.google.com');
        
        // Encontra o campo de pesquisa
        let searchBox = await driver.findElement(By.name('q'));
        //let searchBox = await driver.findElement(By.id('input'));
        // Digite algo e pressione Enter
        await searchBox.sendKeys('teste com selenium', Key.RETURN);
        
        // Aguarda os resultados aparecerem
        await driver.wait(until.elementLocated(By.id('search')));
        
        // Pausa para ver os resultados
        await driver.sleep(5000);
        
    } finally {
        // Fecha o navegador
        await driver.quit();
    }
}

// Executa o teste
exemplo();