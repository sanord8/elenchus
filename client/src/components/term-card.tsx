import { Link } from 'expo-router';
import { Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { ExternalLink } from '@/components/external-link';
import { Card, Row, Tag, Txt } from '@/components/ui';
import { lexiconUrl, qById, refUrl, tr, type Term } from '@/content';
import { usePrefs } from '@/i18n';
import { font, space, useColors } from '@/theme';

export function TermCard({ g, links = true, style }: { g: Term; links?: boolean; style?: StyleProp<ViewStyle> }) {
  const { t, lang } = usePrefs(), c = useColors();
  const rtl = g.lang === 'hbo' || g.lang === 'ar';
  return (
    <Card style={style}>
      <Row style={{ flexWrap: 'nowrap', alignItems: 'baseline' }}>
        <Text style={{ fontSize: 24, color: c.ink, writingDirection: rtl ? 'rtl' : 'ltr', fontFamily: g.lang === 'grc' ? font.greek : undefined }}>{g.term}</Text>
        <Txt v="italic" style={{ flex: 1 }}>{g.tr !== g.term ? g.tr : ''}</Txt>
        <Tag label={t.langs[g.lang]} />
      </Row>
      <Text style={{ fontFamily: font.display, fontSize: 16, color: c.head }}>{g[lang].gloss}</Text>
      <Txt v="small">{g[lang].note}</Txt>
      <Row style={{ marginTop: space.xs }}>
        {g.refs.map(r => (/^(Qur'an|[1-3]? ?[A-Z][a-z]+ \d)/.test(r)
          ? <ExternalLink key={r} href={refUrl(r, lang) as any}><Txt v="link" style={{ fontSize: 14 }}>{tr(r, lang)}</Txt></ExternalLink>
          : <Txt key={r} v="muted" style={{ fontSize: 14 }}>{tr(r, lang)}</Txt>))}
        {g.strong && <ExternalLink href={lexiconUrl(g.strong) as any}><Txt v="link" style={{ fontSize: 14 }}>{t.lexicon} {g.strong}</Txt></ExternalLink>}
      </Row>
      {links && g.qs.length > 0 && (
        <View style={{ marginTop: space.xs }}>
          {g.qs.map(q => <Link key={q} href={`/q/${q}`}><Txt v="link" style={{ fontSize: 14 }}>→ {qById[q][lang].q.replace(/\*/g, '')}</Txt></Link>)}
        </View>
      )}
    </Card>
  );
}
