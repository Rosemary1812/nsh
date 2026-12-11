import { mount, signal, Text, View } from "nsh";
import { Input } from "nsh/base";
import { Window } from "nsh/desktop";

function Panel() {
  const outside = signal(0);
  const pressed = signal(0);
  const menus = signal(0);
  return (
    <View style={{ flex: 1, padding: 20, gap: 12 }}>
      <View onPressOutside={() => outside.set(outside() + 1)}>
        <View testID="inside" style={{ width: 160, height: 40 }} onPress={() => pressed.set(pressed() + 1)}>
          <Text>Inside</Text>
        </View>
        <Input testID="inside-field" defaultValue="Inside text" style={{ width: 200, height: 40 }} />
      </View>
      <View testID="outside" style={{ width: 160, height: 40 }} onPress={() => pressed.set(pressed() + 1)}>
        <Text>Outside</Text>
      </View>
      <View onContextMenu={() => menus.set(menus() + 1)}>
        <Input testID="field" defaultValue="Editable text" style={{ width: 200, height: 40 }} />
      </View>
      <Text>{`Outside presses: ${outside()}`}</Text>
      <Text>{`Button presses: ${pressed()}`}</Text>
      <Text>{`Parent menus: ${menus()}`}</Text>
    </View>
  );
}

mount(() => <Window id="main">{Panel}</Window>);
