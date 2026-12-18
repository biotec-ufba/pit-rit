'use strict';
(()=>{
const names={profile:'Identificação do docente',teaching:'Atividades de ensino e orientação',extension:'Atividades de Extensão',research:'Atividades de Pesquisa e Produção Acadêmica',administration:'Atividades técnico-administrativas e de representação',forecasts:'Previsões',leaves:'Previsões de licenças e afastamentos'};
function clearSection(id){
if(id==='profile'){$('class').value='';levels('');$('work-regime').value='';restoreShifts([]);buildEducation([])}
if(id==='teaching')loadTeaching({});
if(id==='extension')activities.load({extension:[],research:activities.state.research});
if(id==='research')activities.load({extension:activities.state.extension,research:{}});
if(id==='administration')administration.load([]);
if(id==='forecasts')forecast.load({...forecast.state,licenses:[]});
if(id==='leaves')forecast.load({...forecast.state,licenses:[],leaves:[]});
}
const dialog=document.createElement('dialog');dialog.id='clear-form-dialog';const title=document.createElement('h2');const description=document.createElement('p');const actions=document.createElement('div');actions.className='actions';const cancel=document.createElement('button');cancel.type='button';cancel.className='secondary';cancel.textContent='Cancelar';const confirm=document.createElement('button');confirm.type='button';confirm.className='primary';confirm.textContent='Confirmar limpeza';actions.append(cancel,confirm);dialog.append(title,description,actions);document.body.append(dialog);let requested=[];cancel.onclick=()=>dialog.close();
function ask(ids){requested=ids;title.textContent=ids.length>1?'Limpar formulário?':'Limpar esta seção?';description.textContent=ids.length>1?'Serão apagados os registros das abas 02, 03, 04, 05 e 07 deste documento. As abas 01 e 06 serão preservadas. A limpeza será salva neste navegador.':'Serão apagados os dados de '+names[ids[0]]+' deste documento. As demais seções serão preservadas. '+(ids[0]==='profile'?'Os dados do cadastro de login serão mantidos. ':ids[0]==='forecasts'?'As previsões de aposentadoria serão mantidas. ':'')+'A limpeza será salva neste navegador.';dialog.showModal()}
confirm.onclick=()=>{if(!requested.length||!save())return;try{localStorage.setItem(key+'-antes-da-limpeza',read(key))}catch{show('Limpeza cancelada','Não foi possível guardar a cópia anterior à limpeza.');return}requested.forEach(clearSection);markDirty();forecast.refresh();workloadRules.refresh();mandatoryValidation.decorate();if(save()){dialog.close();show('Limpeza concluída',requested.length>1?'Registros apagados. As abas 01 e 06 foram preservadas.':'Os dados desta seção foram apagados.')}requested=[]};
const general=document.createElement('button');general.type='button';general.className='secondary';general.id='clear-all-form';general.textContent='Limpar formulário';general.onclick=()=>ask(['teaching','extension','research','administration','leaves']);$('logout').before(general);
for(const [id,saveId]of Object.entries({profile:'save',teaching:'save-teaching',extension:'extension-save',research:'research-save',administration:'admin-save',leaves:'leaves-save'})){const saveButton=$(saveId);if(!saveButton)continue;const button=document.createElement('button');button.type='button';button.className='secondary clear-section';button.textContent='Limpar esta seção';button.setAttribute('aria-label','Limpar esta seção: '+names[id]);button.onclick=()=>ask([id]);saveButton.after(button)}
})();
