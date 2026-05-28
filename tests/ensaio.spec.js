const { test, expect } = require('@playwright/test');

test('Deve fazer login no Swag Labs, ordenar produtos e buscar um item específico', async ({ page }) => {
  
  // 1. O Palco: Acessando a página oficial de testes (URL limpa e estável)
  console.log('🎬 Iniciando a navegação no Swag Labs...');
  await page.goto('https://www.saucedemo.com/');

  // 2. Seletores Cirúrgicos para Login
  console.log('✍️ Inserindo e-mail e senha de teste...');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');

  // 3. Efetuando o Login (Usando a sua estratégia de Regex)
  const botaoEntrar = page.getByRole('button', { name: /login|entrar/i });
  await botaoEntrar.click();

  console.log('🔄 Validando o redirecionamento pós-login...');
  // Garante que entramos na página interna antes de prosseguir
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // 4. Interagindo com a página (Simulando a navegação que você tinha)
  console.log('⚙️ Ordenando os produtos por preço (Low to High)...');
  const seletorFiltro = page.locator('[data-test="product-sort-container"]');
  await seletorFiltro.selectOption('lohi'); // Ordena do mais barato ao mais caro

  // 5. Buscando/Selecionando o item específico (Substituindo a busca do livro)
  console.log('🔍 Localizando o item "Sauce Labs Backpack"...');
  const itemMochila = page.locator('[data-test="item-4-title-link"]');
  
  // Validação: Garante que a mochila está visível na tela
  await expect(itemMochila).toBeVisible();

  // 6. Entrando nos detalhes do produto
  await itemMochila.click();

  // 7. Validação Final: Verifica se entramos na página interna do produto
  console.log('👀 Validando se estamos na página de detalhes do produto...');
  const botaoVoltar = page.locator('[data-test="back-to-products"]');
  await expect(botaoVoltar).toBeVisible();

  // 8. Registro de Evidência (Screenshot da mochila)
  await page.screenshot({ path: 'resultado_busca_swaglabs.png', fullPage: true });
  console.log('📸 Screenshot salvo com sucesso em resultado_busca_swaglabs.png!');
});