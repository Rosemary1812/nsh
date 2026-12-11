import { Keyboard, Text, View, inputModality, keymap, keyboardFrame, mount, signal } from "nsh";
import { Input } from "nsh/base";
import { Window } from "nsh/desktop";

function App() {
  const value = signal("");
  const readonly = signal(false);
  const submitted = signal(0);
  const shortcuts = signal(0);
  const focuses = signal(0);
  const blurs = signal(0);
  keymap.bind("mod+a", () => shortcuts.set(shortcuts() + 1), { when: "always" });
  return (
    <View style={{ flex: 1 }}>
      <View testID="touch" style={{ width: 120, height: 36 }} onPress={() => {}}><Text>Touch</Text></View>
      <View testID="dismiss" style={{ width: 120, height: 36 }} onPress={() => Keyboard.dismiss()}><Text>Dismiss</Text></View>
      <View testID="readonly" style={{ height: 36 }} onPress={() => readonly.set(!readonly())}><Text>Toggle readonly</Text></View>
      <Input readonly={readonly()} testID="field" onChange={({ value: text }) => value.set(text)}
        onFocus={() => focuses.set(focuses() + 1)} onBlur={() => blurs.set(blurs() + 1)}
        onSubmit={() => submitted.set(submitted() + 1)} />
      <Input testID="keep" submitBehavior="submit" />
      <Text>{`Frame: ${keyboardFrame().height} / ${keyboardFrame().duration}`}</Text>
      <Text>{`Input: ${inputModality() ?? "none"}`}</Text>
      <Text>{`Focus: ${focuses()} / ${blurs()}`}</Text>
      <Text>{`Shortcuts: ${shortcuts()}`}</Text>
      <Text>{`Value: [${value()}]`}</Text>
      <Text>{`Submitted: ${submitted()}`}</Text>
    </View>
  );
}
mount(() => <Window id="main">{App}</Window>);
