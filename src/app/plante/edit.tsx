import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, KeyboardAvoidingView, Pressable, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { OnlineSpecies } from '@/components/OnlineSpecies';
import { Txt } from '@/components/Txt';
import { Button, Chip, Field, ListGroup, RoundButton, Screen, Section, SectionHeader, Stepper, ThemeToggle, TopBar } from '@/components/ui';
import { tr } from '@/i18n';
import { CARE_META, CARE_TYPES } from '@/lib/care';
import { addDays, formatInterval, todayKey } from '@/lib/dates';
import { pickPhoto } from '@/lib/photos';
import { defaultRooms, defaultTags, findSpecies, monthsLabel, speciesById, speciesForPlant, suggestedRoom, type SpeciesPreset } from '@/lib/species';
import type { CareType } from '@/lib/types';
import { usePlant, useStore, type PlantInput } from '@/store/store';
import { useUi } from '@/store/ui';
import { usePlantSearch } from '@/store/usePlantSearch';
import { alpha } from '@/theme/colors';
import { useAppTheme } from '@/theme/theme';
import { radius, spacing, typography } from '@/theme/typography';

type TaskDraft = { type: CareType; enabled: boolean; interval: number; months?: [number, number] };

const DEFAULT_ENABLED: CareType[] = ['water', 'fertilize'];

function lastWateredLabel(v: number): string {
  const t = tr();
  if (v < 0) return t.plants.edit.unknown;
  if (v === 0) return t.dates.today;
  if (v === 1) return t.dates.yesterday;
  return t.dates.daysAgo(v);
}

function intervalStep(v: number) {
  return v >= 60 ? 30 : v >= 21 ? 7 : 1;
}

/** Pièces d'extérieur, dans la langue de l'interface : balcon et potager proposés, plus quelques noms courants. */
function outdoorRooms(): string[] {
  const t = tr();
  return [t.labels.rooms.balcony, t.labels.rooms.garden, ...t.plants.edit.outdoorRooms];
}

/** Rythmes de la fiche : les soins prévus sont activés, les autres désactivés (sauf l'arrosage). */
function presetTasks(prev: TaskDraft[], s: SpeciesPreset): TaskDraft[] {
  return prev.map((t) => {
    const iv = s.intervals[t.type];
    const months = t.type === 'harvest' ? s.harvest : undefined;
    return iv ? { ...t, enabled: true, interval: iv, months } : { ...t, enabled: t.type === 'water' ? t.enabled : false, months };
  });
}

export default function EditPlantScreen() {
  const params = useLocalSearchParams<{ id?: string; onboarding?: string; species?: string }>();
  const { id, onboarding } = params;
  const existing = usePlant(id);
  // Ouvert depuis le catalogue : la fiche pré-remplit le formulaire.
  const initialPreset = existing ? undefined : speciesById(params.species);
  const plants = useStore((s) => s.plants);
  const customRooms = useStore((s) => s.customRooms);
  const customTags = useStore((s) => s.customTags);
  const { addPlant, updatePlant, deletePlant, addRoom, addTag } = useStore.getState();
  const showToast = useUi((s) => s.showToast);
  const { c, dark } = useAppTheme();
  const insets = useSafeAreaInsets();
  const t = tr();
  const te = t.plants.edit;

  const [name, setName] = useState(existing?.name ?? initialPreset?.name ?? '');
  const [speciesId, setSpeciesId] = useState(existing?.species ?? initialPreset?.id);
  const [photoUri, setPhotoUri] = useState(existing?.photoUri);
  const [room, setRoom] = useState(existing?.room ?? (initialPreset && suggestedRoom(initialPreset)) ?? defaultRooms()[0]);
  const [location, setLocation] = useState(existing?.location ?? '');
  const [tags, setTags] = useState<string[]>(existing?.tags ?? initialPreset?.tags ?? []);
  const [notes, setNotes] = useState(existing?.notes ?? '');
  const [sitterNote, setSitterNote] = useState(existing?.sitterNote ?? initialPreset?.sitterNote ?? '');
  const [lastWatered, setLastWatered] = useState(-1);
  const [tasks, setTasks] = useState<TaskDraft[]>(() => {
    const drafts: TaskDraft[] = CARE_TYPES.map((type) => {
      const saved = existing?.tasks.find((x) => x.type === type);
      return saved
        ? { type, enabled: saved.enabled, interval: saved.baseInterval, months: saved.months }
        : { type, enabled: !existing && DEFAULT_ENABLED.includes(type), interval: CARE_META[type].defaultInterval };
    });
    return initialPreset ? presetTasks(drafts, initialPreset) : drafts;
  });
  const [expanded, setExpanded] = useState<CareType | null>(null);
  const [newRoom, setNewRoom] = useState<string | null>(null);
  const [newTag, setNewTag] = useState<string | null>(null);
  const [presetApplied, setPresetApplied] = useState<string | null>(initialPreset?.name ?? null);
  const sheet = speciesById(speciesId) ?? speciesForPlant({ name });
  const edible = sheet?.category === 'potager' || sheet?.category === 'aromatique';
  const visibleTasks = tasks.filter((x) => x.type !== 'harvest' || x.enabled || edible || outdoorRooms().includes(room));

  const rooms = useMemo(
    () => [...new Set([...defaultRooms().slice(0, 4), ...plants.map((p) => p.room), ...customRooms, room])],
    [plants, customRooms, room],
  );
  const allTags = useMemo(() => [...new Set([...defaultTags(), ...customTags, ...tags])], [customTags, tags]);
  const suggestions = useMemo(
    () => (presetApplied === name ? [] : findSpecies(name).filter((s) => s.name !== name)),
    [name, presetApplied],
  );
  // Autocomplétion en ligne : seulement pendant la saisie d'un nouveau nom.
  const online = usePlantSearch(name, { enabled: presetApplied !== name && name !== existing?.name, limit: 5 });
  const localIds = useMemo(() => new Set(suggestions.map((s) => s.id)), [suggestions]);

  const applyPreset = (s: SpeciesPreset) => {
    setName(s.name);
    setSpeciesId(s.id);
    setPresetApplied(s.name);
    setTasks((prev) => presetTasks(prev, s));
    if (s.tags) setTags((prev) => [...new Set([...prev, ...s.tags!])]);
    if (s.sitterNote && !sitterNote) setSitterNote(s.sitterNote);
    const suggested = suggestedRoom(s);
    if (!existing && suggested && room === defaultRooms()[0]) setRoom(suggested);
  };

  const setTask = (type: CareType, patch: Partial<TaskDraft>) =>
    setTasks((prev) => prev.map((x) => (x.type === type ? { ...x, ...patch } : x)));

  const onPhoto = async () => {
    const uri = await pickPhoto(t.plants.detail.plantPhoto);
    if (uri) setPhotoUri(uri);
  };

  const save = () => {
    const input: PlantInput = {
      name: name.trim(),
      species: speciesId,
      room,
      location,
      tags,
      photoUri,
      notes,
      sitterNote,
      tasks,
      lastWatered: lastWatered >= 0 ? addDays(todayKey(), -lastWatered) : null,
    };
    if (existing) {
      updatePlant(existing.id, input);
      router.back();
      return;
    }
    addPlant(input);
    if (onboarding) {
      router.replace({ pathname: '/onboarding', params: { step: '3' } });
      return;
    }
    showToast(te.added(input.name));
    router.back();
  };

  const remove = () => {
    if (!existing) return;
    Alert.alert(te.deleteTitle(existing.name), te.deleteBody, [
      { text: t.plants.keep, style: 'cancel' },
      {
        text: t.common.delete,
        style: 'destructive',
        onPress: () => {
          deletePlant(existing.id);
          router.dismissTo('/plantes');
        },
      },
    ]);
  };

  const inlineInput = (value: string, onChange: (v: string) => void, onSubmit: () => void, placeholder: string) => (
    <TextInput
      autoFocus
      value={value}
      onChangeText={onChange}
      onSubmitEditing={onSubmit}
      onBlur={onSubmit}
      placeholder={placeholder}
      placeholderTextColor={alpha(c.onSurfaceVariant, 0.7)}
      returnKeyType="done"
      style={[typography.labelMd, { minHeight: 36, minWidth: 110, paddingHorizontal: spacing.md, borderRadius: radius.full, borderWidth: 1, borderColor: c.primary, color: c.onSurface }]}
    />
  );

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: c.surface }}>
      <Screen gap={spacing.lg} bottomSpace={spacing.lg}>
        <TopBar
          left={<RoundButton icon="close" label={t.common.close} onPress={() => router.back()} />}
          title={existing ? t.plants.editPlant : te.newTitle}
          right={<ThemeToggle />}
        />

        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md }}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={te.choosePhoto}
            onPress={onPhoto}
            style={{
              width: 80,
              height: 80,
              borderRadius: radius.xxl,
              backgroundColor: c.surfaceContainer,
              borderWidth: photoUri ? 0 : 1,
              borderStyle: 'dashed',
              borderColor: c.outline,
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              marginTop: 4,
            }}>
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={{ width: 80, height: 80 }} contentFit="cover" />
            ) : (
              <>
                <Icon name="add_a_photo" size={24} color={c.onSurfaceVariant} />
                <Txt variant="labelSm" color="onSurfaceVariant">
                  {te.photo}
                </Txt>
              </>
            )}
          </Pressable>
          <View style={{ flex: 1, gap: spacing.sm }}>
            <Field label={te.nameLabel} value={name} onChangeText={setName} placeholder={te.namePlaceholder} autoCapitalize="sentences" returnKeyType="done" />
            {suggestions.length > 0 ? (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
                {suggestions.map((s) => (
                  <Chip key={s.id} label={s.name} icon="sparkle" bordered={false} onPress={() => applyPreset(s)} />
                ))}
              </View>
            ) : null}
            {!existing && !onboarding ? (
              <Pressable accessibilityRole="link" hitSlop={8} onPress={() => router.replace('/catalogue')} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs, alignSelf: 'flex-start' }}>
                <Icon name="book" size={16} color={c.primary} />
                <Txt variant="labelMd" color="primary">
                  {te.browseCatalogue}
                </Txt>
              </Pressable>
            ) : null}
          </View>
        </View>

        <OnlineSpecies title={te.allSpecies} query={name} search={online} onPick={applyPreset} exclude={localIds} />

        <Section gap={spacing.xs}>
          <Txt variant="labelMd" color="onSurfaceVariant">
            {te.room}
          </Txt>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
            {rooms.map((r) => (
              <Chip key={r} label={r} selected={r === room} bordered={false} onPress={() => setRoom(r)} />
            ))}
            {newRoom !== null ? (
              inlineInput(newRoom, setNewRoom, () => {
                const n = newRoom.trim();
                if (n) {
                  addRoom(n);
                  setRoom(n);
                }
                setNewRoom(null);
              }, te.newRoom)
            ) : (
              <Chip label={te.otherRoom} bordered={false} onPress={() => setNewRoom('')} />
            )}
          </View>
        </Section>

        <Field label={te.locationLabel} value={location} onChangeText={setLocation} placeholder={te.locationPlaceholder} />

        <Section gap={spacing.xs}>
          <Txt variant="labelMd" color="onSurfaceVariant">
            {te.tags}
          </Txt>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs }}>
            {allTags.map((tag) => (
              <Chip
                key={tag}
                label={tag}
                selected={tags.includes(tag)}
                bordered={false}
                onPress={() => setTags(tags.includes(tag) ? tags.filter((x) => x !== tag) : [...tags, tag])}
              />
            ))}
            {newTag !== null ? (
              inlineInput(newTag, setNewTag, () => {
                const n = newTag.trim();
                if (n) {
                  addTag(n);
                  setTags([...new Set([...tags, n])]);
                }
                setNewTag(null);
              }, te.newTag)
            ) : (
              <Chip label={te.addTag} bordered={false} onPress={() => setNewTag('')} />
            )}
          </View>
        </Section>

        <Section>
          <SectionHeader title={te.remindersTitle} />
          <ListGroup>
            {visibleTasks.map((task) => {
              const open = expanded === task.type;
              const color = task.enabled ? c.primary : c.onSurfaceVariant;
              return (
                <View key={task.type}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ expanded: open }}
                    onPress={() => setExpanded(open ? null : task.type)}
                    style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.md }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                      <Icon name={CARE_META[task.type].icon} size={20} color={color} />
                      <Txt variant="bodyLg">{CARE_META[task.type].label}</Txt>
                    </View>
                    {task.enabled ? (
                      <Txt variant="monoMd" tint={c.primary}>
                        {te.every(formatInterval(task.interval))}
                      </Txt>
                    ) : (
                      <Txt variant="labelMd" color="onSurfaceVariant">
                        {te.disabled}
                      </Txt>
                    )}
                  </Pressable>
                  {open ? (
                    <View style={{ paddingHorizontal: spacing.md, paddingBottom: spacing.md, gap: spacing.sm }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm }}>
                        <Stepper
                          label={te.rhythmOf(CARE_META[task.type].label)}
                          value={task.interval}
                          min={1}
                          max={730}
                          step={intervalStep(task.interval)}
                          format={(v) => `${formatInterval(v)}`}
                          onChange={(v) => setTask(task.type, { interval: v, enabled: true })}
                        />
                        <Button
                          label={task.enabled ? te.disable : te.enable}
                          variant={task.enabled ? 'outline' : 'primary'}
                          size="sm"
                          onPress={() => setTask(task.type, { enabled: !task.enabled })}
                        />
                      </View>
                      {task.type === 'water' ? (
                        <Txt variant="labelMd" color="onSurfaceVariant">
                          {te.waterHint}
                        </Txt>
                      ) : null}
                      {task.type === 'harvest' ? (
                        <Txt variant="labelMd" color="onSurfaceVariant">
                          {task.months
                            ? te.harvestSeason(monthsLabel(task.months))
                            : te.harvestAllYear}
                        </Txt>
                      ) : null}
                    </View>
                  ) : null}
                </View>
              );
            })}
          </ListGroup>
        </Section>

        {!existing ? (
          <View style={{ borderRadius: radius.xl, backgroundColor: c.surfaceContainerLow, padding: spacing.md, gap: spacing.sm }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm }}>
              <View style={{ flex: 1 }}>
                <Txt variant="titleMd">{te.lastWateredTitle}</Txt>
                <Txt variant="bodyMd" color="onSurfaceVariant">
                  {te.lastWateredHint}
                </Txt>
              </View>
            </View>
            <Stepper label={te.lastWatered} value={lastWatered} min={-1} max={60} onChange={setLastWatered} format={lastWateredLabel} />
          </View>
        ) : null}

        <Field label={te.notesLabel} value={notes} onChangeText={setNotes} placeholder={te.notesPlaceholder} multiline numberOfLines={3} style={{ minHeight: 84 }} />
        <Field label={te.sitterLabel} value={sitterNote} onChangeText={setSitterNote} placeholder={te.sitterPlaceholder} />

        {existing ? (
          <Button label={te.deletePlant} icon="delete" variant="ghost" size="md" onPress={remove} />
        ) : null}
      </Screen>

      <View
        style={{
          paddingHorizontal: spacing.page,
          paddingTop: spacing.md,
          paddingBottom: insets.bottom + spacing.md,
          backgroundColor: c.surface,
          borderTopWidth: 1,
          borderTopColor: dark ? c.outlineVariant : alpha(c.outlineVariant, 0.5),
        }}>
        <Button label={existing ? te.saveChanges : te.savePlant} disabled={!name.trim()} onPress={save} />
      </View>
    </KeyboardAvoidingView>
  );
}
