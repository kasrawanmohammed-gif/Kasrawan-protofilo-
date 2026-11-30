import './index.css';
import { initInfographicsModule, type LangCode } from './infographics';
import { initGraphicDesignModule } from './graphicDesign';
import { initMotionGraphicsModule } from './motionGraphics';

declare global {
  interface Window {
    __renderInfographics?: (lang: LangCode) => void;
    __renderGraphicDesign?: (lang: LangCode) => void;
    __renderMotionGraphics?: (lang: LangCode) => void;
  }
}

const renderInfographics = initInfographicsModule();
const renderGraphicDesign = initGraphicDesignModule();
const renderMotionGraphics = initMotionGraphicsModule();

window.__renderInfographics = renderInfographics;
window.__renderGraphicDesign = renderGraphicDesign;
window.__renderMotionGraphics = renderMotionGraphics;

const currentLangAttr = document.documentElement.getAttribute('lang');
const initialLang: LangCode =
  currentLangAttr === 'ckb' ? 'ku' : currentLangAttr === 'ar' ? 'ar' : 'en';

renderInfographics(initialLang);
renderGraphicDesign(initialLang);
renderMotionGraphics(initialLang);
