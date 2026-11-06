import { Link, router, useLocalSearchParams, type Href } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, Share, View } from 'react-native';

import { Check, Field } from '@/components/form';
import { Card, Chip, Md, Row, Screen, Section, Tag, Txt } from '@/components/ui';
import { qById } from '@/content';
import { usePrefs } from '@/i18n';
import { useAuth } from '@/state/auth';
import { redirectTo, supabase, type Submission } from '@/state/supabase';
import { space, useColors } from '@/theme';

function Err({ msg }: { msg?: string | null }) {
  const c = useColors();
  return msg ? <Txt v="small" style={{ color: c.bad }}>{msg}</Txt> : null;
}

function SignIn() {
  const { t } = usePrefs();
  const [email, setEmail] = useState(''), [code, setCode] = useState(''), [sent, setSent] = useState(false), [err, setErr] = useState<string | null>(null), [busy, setBusy] = useState(false);
  const run = async (f: () => Promise<{ error: { message: string } | null }>, after?: () => void) => {
    setBusy(true); setErr(null);
    const { error } = await f(); setBusy(false);
    if (error) setErr(error.message); else after?.();
  };
  return (
    <Card>
      <Txt v="small">{t.c.readNoAccount}</Txt>
      <View style={{ gap: space.m, marginTop: space.m }}>
        <Field label={t.c.email} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" inputMode="email" />
        {!sent && <Row><Chip label={t.c.sendCode} on onPress={() => !busy && run(() => supabase.auth.signInWithOtp({ email: email.trim(), options: { emailRedirectTo: redirectTo() } }), () => setSent(true))} /></Row>}
        {sent && <>
          <Txt v="small">{t.c.codeSent}</Txt>
          <Field label={t.c.code} value={code} onChangeText={setCode} keyboardType="number-pad" autoComplete="one-time-code" maxLength={6} />
          <Row><Chip label={t.c.verify} on onPress={() => !busy && run(() => supabase.auth.verifyOtp({ email: email.trim(), token: code.trim(), type: 'email' }))} /></Row>
        </>}
        <Err msg={err} />
      </View>
    </Card>
  );
}

function Setup() {
  const { t } = usePrefs(), { session, reload } = useAuth();
  const [name, setName] = useState(''), [age, setAge] = useState(false), [lic, setLic] = useState(false), [priv, setPriv] = useState(false), [err, setErr] = useState<string | null>(null);
  const ok = name.trim().length > 0 && age && lic && priv;
  const save = async () => {
    const { error } = await supabase.from('profiles').insert({ id: session!.user.id, display_name: name.trim(), age_ok: age, licence_ok: lic });
    if (error) setErr(error.message); else reload();
  };
  return (
    <Card>
      <Txt v="h3">{t.c.setup}</Txt>
      <View style={{ gap: space.m, marginTop: space.m }}>
        <Field label={t.c.displayName} value={name} onChangeText={setName} maxLength={40} />
        <Check label={t.c.age} on={age} onChange={setAge} />
        <Check label={t.c.licence} on={lic} onChange={setLic} />
        <Check label={t.c.privacyAccept} on={priv} onChange={setPriv} />
        <Link href={"/privacy" as Href}><Txt v="link">{t.c.privacy}</Txt></Link>
        <Txt v="small">{t.c.under14}</Txt>
        <Row><Chip label={t.c.save} on={ok} onPress={() => ok && save()} /></Row>
        <Err msg={err} />
      </View>
    </Card>
  );
}

function Status({ s }: { s: Submission }) {
  const { t } = usePrefs(), c = useColors();
  return <Txt v="label" style={{ color: s.status === 'approved' ? c.ok : s.status === 'rejected' ? c.bad : c.muted }}>{t.c.status[s.status]}</Txt>;
}

function Mine() {
  const { t } = usePrefs(), { session } = useAuth();
  const [rows, setRows] = useState<Submission[]>([]);
  useEffect(() => {
    if (session) supabase.from('submissions').select('*').eq('author', session.user.id).order('created_at', { ascending: false }).then(r => setRows((r.data ?? []) as Submission[]));
  }, [session]);
  return (
    <Section title={t.c.mine}>
      {rows.length ? rows.map(s => (
        <Card key={s.id}>
          <Row><Tag label={t.c.kind[s.kind]} /><Status s={s} /></Row>
          <Txt v="h3" style={{ marginTop: space.s }}>{s.title}</Txt>
          {s.editor_note ? <Txt v="small">{s.editor_note}</Txt> : null}
        </Card>
      )) : <Txt v="muted">{t.c.none}</Txt>}
    </Section>
  );
}

export function Account() {
  const { t } = usePrefs(), { session, profile, ready } = useAuth();
  const [confirm, setConfirm] = useState(false), [err, setErr] = useState<string | null>(null);
  const exportData = async () => {
    const { data, error } = await supabase.rpc('export_my_data');
    if (error) return setErr(error.message);
    const json = JSON.stringify(data, null, 2);
    if (Platform.OS === 'web') {
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' })); a.download = 'mis-datos.json'; a.click();
    } else await Share.share({ message: json });
  };
  const erase = async () => {
    if (!confirm) return setConfirm(true);
    const { error } = await supabase.rpc('delete_my_account');
    if (error) return setErr(error.message);
    await supabase.auth.signOut();
  };
  if (!ready) return <Screen title={t.c.account}>{null}</Screen>;
  return (
    <Screen title={t.c.account}>
      <Txt v="small">{t.c.communityLede}</Txt>
      <Section>
        {!session ? <SignIn /> : !profile ? <Setup /> : <>
          <Row><Txt v="h2">{t.c.hello}, {profile.display_name}</Txt>{profile.role === 'editor' && <Tag label={t.c.editor} />}</Row>
          <Row style={{ marginTop: space.m }}>
            <Chip label={t.c.submit} on href={"/submit" as Href} />
            {profile.role === 'editor' && <Chip label={t.c.moderation} href={"/moderation" as Href} />}
            <Chip label={t.c.approved} href={"/contributions" as Href} />
          </Row>
        </>}
      </Section>
      {profile && <Mine />}
      <Section>
        <Row>
          <Chip label={t.c.privacy} href={"/privacy" as Href} />
          {session && <Chip label={t.c.exportData} onPress={exportData} />}
          {session && <Chip label={t.c.signOut} onPress={() => supabase.auth.signOut()} />}
          {session && <Chip label={t.c.deleteAccount} on={confirm} onPress={erase} />}
        </Row>
        {confirm && <Txt v="small" style={{ marginTop: space.s }}>{t.c.confirmDelete}</Txt>}
        <Err msg={err} />
      </Section>
    </Screen>
  );
}

export function Submit() {
  const { t, lang } = usePrefs(), { session, profile } = useAuth(), p = useLocalSearchParams<{ q?: string }>();
  const target = p.q && qById[p.q] ? p.q : undefined;
  const [kind, setKind] = useState<'question' | 'answer'>(target ? 'answer' : 'question'), [l, setL] = useState(lang);
  const [title, setTitle] = useState(''), [body, setBody] = useState(''), [err, setErr] = useState<string | null>(null), [done, setDone] = useState(false);
  if (!session || !profile) return <Screen title={t.c.submit}><Txt>{t.c.signInFirst}</Txt><Link href={"/account" as Href}><Txt v="link">{t.c.account}</Txt></Link></Screen>;
  const ok = title.trim().length >= 3 && body.trim().length >= 10 && (kind === 'question' || target);
  const send = async () => {
    const { error } = await supabase.from('submissions').insert({ author: session.user.id, kind, question_id: kind === 'answer' ? target : null, lang: l, title: title.trim(), body: body.trim() });
    if (error) setErr(error.message); else setDone(true);
  };
  if (done) return <Screen title={t.c.submit}><Txt>{t.c.sent}</Txt><Row style={{ marginTop: space.m }}><Chip label={t.c.mine} onPress={() => router.replace("/account" as Href)} /></Row></Screen>;
  return (
    <Screen title={t.c.submit}>
      <View style={{ gap: space.m }}>
        <Row>
          <Chip label={t.c.kind.question} on={kind === 'question'} onPress={() => setKind('question')} />
          {target && <Chip label={t.c.kind.answer} on={kind === 'answer'} onPress={() => setKind('answer')} />}
          <Chip label="ES" on={l === 'es'} onPress={() => setL('es')} />
          <Chip label="EN" on={l === 'en'} onPress={() => setL('en')} />
        </Row>
        {kind === 'answer' && target && <Txt v="small">{t.c.forQuestion}: <Md v="small">{qById[target][lang].q}</Md></Txt>}
        <Field label={t.c.title} hint={kind === 'question' ? t.c.titleQ : t.c.titleA} value={title} onChangeText={setTitle} maxLength={200} />
        <Field label={t.c.body} hint={kind === 'question' ? t.c.bodyQ : t.c.bodyA} value={body} onChangeText={setBody} maxLength={5000} multiline />
        <Txt v="small">{t.c.licence}</Txt>
        <Row><Chip label={t.c.send} on={!!ok} onPress={() => ok && send()} /></Row>
        <Err msg={err} />
      </View>
    </Screen>
  );
}

type Report = { id: string; reason: string; submission_id: string; submissions: { title: string } | null };

export function Moderation() {
  const { t } = usePrefs(), { profile } = useAuth();
  const [rows, setRows] = useState<Submission[]>([]), [reports, setReports] = useState<Report[]>([]), [notes, setNotes] = useState<Record<string, string>>({}), [err, setErr] = useState<string | null>(null);
  const [tick, setTick] = useState(0), load = () => setTick(tick + 1);
  useEffect(() => {
    if (profile?.role !== 'editor') return;
    Promise.all([
      supabase.from('submissions').select('*').eq('status', 'pending').order('created_at'),
      supabase.from('reports').select('id, reason, submission_id, submissions(title)').order('created_at'),
    ]).then(([s, r]) => { setRows((s.data ?? []) as Submission[]); setReports((r.data ?? []) as unknown as Report[]); });
  }, [profile, tick]);
  if (profile?.role !== 'editor') return <Screen title={t.c.moderation}><Txt v="muted">{t.c.none}</Txt></Screen>;
  const review = async (id: string, status: 'approved' | 'rejected') => {
    const { error } = await supabase.from('submissions').update({ status, editor_note: notes[id]?.trim() || null }).eq('id', id);
    if (error) setErr(error.message); else load();
  };
  const resolve = async (id: string) => { await supabase.from('reports').delete().eq('id', id); load(); };
  return (
    <Screen title={t.c.moderation}>
      <Err msg={err} />
      {rows.length ? rows.map(s => (
        <Card key={s.id}>
          <Row><Tag label={t.c.kind[s.kind]} /><Tag label={s.lang.toUpperCase()} />{s.question_id && <Txt v="small">{s.question_id}</Txt>}</Row>
          <Txt v="h3" style={{ marginTop: space.s }}>{s.title}</Txt>
          <Txt>{s.body}</Txt>
          <View style={{ marginTop: space.m, gap: space.s }}>
            <Field label={t.c.note} value={notes[s.id] ?? ''} onChangeText={v => setNotes({ ...notes, [s.id]: v })} maxLength={1000} />
            <Row><Chip label={t.c.approve} on onPress={() => review(s.id, 'approved')} /><Chip label={t.c.reject} onPress={() => review(s.id, 'rejected')} /></Row>
          </View>
        </Card>
      )) : <Txt v="muted">{t.c.none}</Txt>}
      <Section title={t.c.reports}>
        {reports.length ? reports.map(r => (
          <Card key={r.id}><Txt v="h3">{r.submissions?.title}</Txt><Txt v="small">{r.reason}</Txt><Row><Chip label="✓" onPress={() => resolve(r.id)} /></Row></Card>
        )) : <Txt v="muted">{t.c.none}</Txt>}
      </Section>
    </Screen>
  );
}

export function Contributions() {
  const { t, lang } = usePrefs(), { session, profile } = useAuth();
  const [rows, setRows] = useState<Submission[]>([]), [open, setOpen] = useState<string | null>(null), [reason, setReason] = useState(''), [msg, setMsg] = useState<string | null>(null);
  useEffect(() => { supabase.from('submissions').select('*').eq('status', 'approved').order('created_at', { ascending: false }).limit(100).then(r => setRows((r.data ?? []) as Submission[])); }, []);
  const report = async (id: string) => {
    const { error } = await supabase.from('reports').insert({ submission_id: id, reporter: session!.user.id, reason: reason.trim() });
    setMsg(error ? error.message : t.c.reported); setOpen(null); setReason('');
  };
  return (
    <Screen title={t.c.approved}>
      <Txt v="small">{t.c.communityLede}</Txt>
      {msg && <Txt v="small" style={{ marginTop: space.s }}>{msg}</Txt>}
      <Section>
        {rows.length ? rows.map(s => (
          <Card key={s.id}>
            <Row><Tag label={t.c.kind[s.kind]} />{s.question_id && qById[s.question_id] && <Link href={`/q/${s.question_id}`}><Txt v="link" style={{ fontSize: 14 }}>{qById[s.question_id][lang].q}</Txt></Link>}</Row>
            <Txt v="h3" style={{ marginTop: space.s }}>{s.title}</Txt>
            <Txt>{s.body}</Txt>
            {session && profile && (open === s.id
              ? <View style={{ gap: space.s, marginTop: space.s }}><Field label={t.c.reason} value={reason} onChangeText={setReason} maxLength={500} /><Row><Chip label={t.c.report} on onPress={() => reason.trim().length >= 3 && report(s.id)} /></Row></View>
              : <Row style={{ marginTop: space.s }}><Chip label={t.c.report} onPress={() => setOpen(s.id)} /></Row>)}
          </Card>
        )) : <Txt v="muted">{t.c.none}</Txt>}
      </Section>
    </Screen>
  );
}

export function Privacy() {
  const { t } = usePrefs();
  return (
    <Screen title={t.c.privacy}>
      {t.privacyText.map(([h, p]) => <Section key={h} title={h}><Txt>{p}</Txt></Section>)}
    </Screen>
  );
}
