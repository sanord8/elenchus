import { ItemRow } from '@/components/item-row';
import { QList } from '@/components/question-row';
import { Chip, Grid, Row, Screen, Section, Txt } from '@/components/ui';
import { space } from '@/theme';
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
          <QList qs={qs} showGroup />
        </Section>
      )}
      {!!items.length && <Section title={t.resources}><Grid min={440} gap={space.xl} rowGap={0} fill={false}>{items.map(it => <ItemRow key={it.id} it={it} />)}</Grid></Section>}
      {extra}
    </Screen>
  );
}
