// The first prefetched row follows the render window, including any overscan
// folded past the start. Clearing the prop restores the default window.
import { List, Text, View, signal } from "nsh";

const rows = Array.from({ length: 100 }, (_, i) => i);

export default function App() {
  const overscan = signal<number | undefined>(0.25);
  const first = signal(-1);
  return (
    <View style={{ flex: 1, paddingTop: 20 }}>
      <Text>{`First prefetched: ${first()}`}</Text>
      <View testID="reset-overscan" style={{ height: 40 }} onPress={() => overscan.set(undefined)}>
        <Text>Use default overscan</Text>
      </View>
      <List each={rows} estimatedItemSize={40} overscan={overscan()} style={{ height: 200 }}
        onPrefetch={(range) => first.set(range.first)}>
        {(item) => <View style={{ height: 40 }}><Text>{`Row ${item()}`}</Text></View>}
      </List>
    </View>
  );
}
