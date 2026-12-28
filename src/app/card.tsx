import { router } from 'expo-router';
import { Button, Field, Screen } from '@/components/ui';

export default function CardEditor() {
  return (
    <Screen title="Edit card">
      <Field label="Front" placeholder="Question" value="What is a cell?" />
      <Button text="Add image" onPress={() => {}} />
      <Field label="Back" placeholder="Answer" value="The basic unit of life" />
      <Button text="Add image" onPress={() => {}} />
      <Field label="Other accepted answers" placeholder="Optional" />
      <Button tone="accent" text="Save" onPress={() => router.back()} />
    </Screen>
  );
}
