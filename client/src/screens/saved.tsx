import { ItemRow } from '@/components/item-row';
import { QuestionRow } from '@/components/question-row';
import { Chip, Row, Screen, Section, Txt } from '@/components/ui';
import { allItems, qById } from '@/content';
import { usePrefs } from '@/i18n';
import { useSaved } from '@/state/saved';
import { printableQ, printDoc } from '@/utils/printable';
import { printHtml } from '@/utils/print';
import { linkTo } from '@/utils/share';

export function Saved({ extra }: { extra?: React.ReactNode }) {
  const { t, lang } = usePrefs(), { saved } = useSaved();
  const qs = saved.q.map(id => qById[id]).filter(Boolean);
  const items = allItems(lang).filter(it => saved.r.includes(`${it.kind === 'book' ? 'b' : 'r'}:${it.id}`));
  const print = (pocket: boolean) => printHtml(printDoc(qs.map(q => printableQ(q, lang, t, pocket, linkTo(`/q/${q.id}`))).join(''), lang));
  return (
    <Screen title={t.savedTitle}>
      {!qs.length && !items.length && <Txt v="muted">{t.savedEmpty}</Txt>}
      {!!qs.length && (
        <Section title={t.tabs.questions} style={{ marginTop: 0 }}>
          <Row><Chip label={`${t.printSaved} (${qs.length})`} on onPress={() => print(false)} /><Chip label={t.pocketSaved} onPress={() => print(true)} /></Row>
          {qs.map(q => <QuestionRow key={q.id} q={q} showGroup />)}
        </Section>
      )}
      {!!items.length && <Section title={t.resources}>{items.map(it => <ItemRow key={it.id} it={it} />)}</Section>}
      {extra}
    </Screen>
  );
}
