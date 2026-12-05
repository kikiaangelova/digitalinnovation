import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_SUBMODULES_2026 } from '@/data/curriculum-2026-content';
import { getMicroLesson } from '@/data/curriculum-2026-microlessons';
import AppHeader from '@/components/layout/AppHeader';
import MarkdownContent from '@/components/ui/markdown-content';
import { useLang } from '@/context/LangContext';

const linkStyle = 'block rounded-lg border bg-card px-4 py-3 text-base font-medium hover:border-primary focus-visible:ring-2 focus-visible:ring-primary';
const sectionStyle = 'space-y-3';
const frameStyle = 'container mx-auto max-w-3xl space-y-7 px-4 py-7';
const textStyle = 'whitespace-pre-line leading-relaxed';

export default function PathwayDecisionLesson({ id, backTo, backBg, backEn }: { id?: string; backTo: string; backBg: string; backEn: string }) {
  const {lang} = useLang();
  const t = (bg: string, en: string) => lang === 'bg' ? bg : en;
  const item = ALL_SUBMODULES_2026.find(x => x.id === id);
  const micro = item && getMicroLesson(item.id);
  const [picked,setPicked] = useState<{id:string; index:number} | null>(null);
  const option = micro && picked?.id === id && picked ? micro.options[picked.index] : undefined;
  return <><AppHeader/><main className={frameStyle}>
    <Link to={backTo} className="text-sm underline">{t(backBg,backEn)}</Link>
    {item ? <><div className={sectionStyle}><h1 className="text-3xl font-semibold">{t(item.titleBg,item.titleEn)}</h1><p>{t(item.summaryBg,item.summaryEn)}</p></div>
      {micro && <p className={textStyle}>{t(micro.storyBg,micro.storyEn)}</p>}
      <section className={sectionStyle}><h2 className="text-xl font-semibold">{t('Как работи','How it works')}</h2><MarkdownContent content={t(item.theoryBg,item.theoryEn)} /></section>
      <section className={sectionStyle}><h2 className="text-xl font-semibold">{t('Как да провериш','How to check')}</h2><p className={textStyle}>{t(item.frameworkBg,item.frameworkEn)}</p><p className={textStyle}>{t(item.exampleBg,item.exampleEn)}</p></section>
      {micro && <section className={sectionStyle}><h2 className="text-xl font-semibold">{t(micro.decisionPromptBg,micro.decisionPromptEn)}</h2>
        <div className="grid gap-2">{micro.options.map((o,i) => <button key={i} type="button" className={linkStyle+' text-left aria-pressed:border-primary aria-pressed:bg-primary/10'} aria-pressed={picked?.id===id && picked?.index===i} onClick={()=>setPicked({id:item.id,index:i})}>{t(o.labelBg,o.labelEn)}</button>)}</div>
        <div role="status">{option && <p className="rounded-lg border bg-card p-4">{t(option.consequenceBg,option.consequenceEn)}</p>}</div>
        <p>{t(micro.reflectionBg,micro.reflectionEn)}</p><p>{t(micro.applyBg,micro.applyEn)}</p>
      </section>}
    </> : <h1 className="text-2xl">{t('Този урок не е намерен','This lesson was not found')}</h1>}
  </main></>;
}
