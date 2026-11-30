import './index.css';
import { initInfographicsModule, type LangCode } from './infographics';
import { initGraphicDesignModule } from './graphicDesign';

declare global {
  interface Window {
    __renderInfographics?: (lang: LangCode) => void;
    __renderGraphicDesign?: (lang: LangCode) => void;
  }
}

const renderInfographics = initInfographicsModule();
const renderGraphicDesign = initGraphicDesignModule();

window.__renderInfographics = renderInfographics;
window.__renderGraphicDesign = renderGraphicDesign;

const currentLangAttr = document.documentElement.getAttribute('lang');
const initialLang: LangCode =
  currentLangAttr === 'ckb' ? 'ku' : currentLangAttr === 'ar' ? 'ar' : 'en';

renderInfographics(initialLang);
renderGraphicDesign(initialLang);
