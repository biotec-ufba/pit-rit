'use strict';
(()=>{
const page=document.createElement('main');page.id='instructions-page';page.hidden=true;page.setAttribute('aria-labelledby','instructions-title');
const panel=document.createElement('section');panel.className='panel';
const title=document.createElement('h1');title.id='instructions-title';title.textContent='Antes de começar';title.tabIndex=-1;
const intro=document.createElement('p');intro.textContent='Veja como salvar, recuperar e revisar seu PIT/RIT.';
const list=document.createElement('dl');list.className='instructions-list';
for(const [name,text]of [
['Salvar','Salva o progresso neste navegador e computador.'],
['Importar JSON','Recupera os dados de um documento de backup. Os dados ficam armazenados neste navegador e computador. Baixe o backup JSON periodicamente e guarde-o em um lugar seguro para evitar perdas.'],
['Limpar formulário','Apaga os registros das abas 02, 03, 04, 05 e 07, após confirmação. Preserva a identificação do docente (01) e as previsões de aposentadoria (06).'],
['Revisar documento','Abre a revisão do PIT/RIT cadastrado para conferir os dados antes de concluir.'],
['Enviar ao Departamento','Depois de concluir, salve o PDF e o JSON e envie os dois arquivos como anexos para o e-mail do Departamento: depbiotec@ufba.br.']
]){const term=document.createElement('dt');term.textContent=name;const detail=document.createElement('dd');detail.textContent=text;list.append(term,detail)}
const button=document.createElement('button');button.type='button';button.className='primary';button.textContent='Continuar para o formulário →';button.onclick=()=>{page.hidden=true;$('workspace').hidden=false;window.scrollTo(0,0);$('class').focus()};panel.append(title,intro,list,button);page.append(panel);$('workspace').before(page);
window.showInstructions=()=>{$('workspace').hidden=true;page.hidden=false;title.focus()};
})();
