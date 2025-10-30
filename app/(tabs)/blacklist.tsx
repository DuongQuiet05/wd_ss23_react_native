import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useContact } from "@/hooks/contact.hooks";

export default function BlacklistScreen() {
  const {
    blockeds = [],
    toggleBlock, // mutate: (id:number)
    isLoadingContacts,
    isFetchingContacts, // optional: () => void
  } = useContact();

  const handleUnblock = (id: string) => {
    // gọi API toggle để bỏ chặn
    toggleBlock(Number(id), {
      onSuccess: () => {
        // đã invalidate trong hook, không cần làm gì thêm
      },
    });
  };

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.itemContainer}>
      <View>
        <Text style={styles.nameText}>{item.name}</Text>
        <Text style={styles.phoneText}>{item.phone}</Text>
      </View>
      <TouchableOpacity
        style={styles.unblockButton}
        onPress={() => handleUnblock(item.id)}
      >
        <Text style={styles.unblockButtonText}>Bỏ chặn</Text>
      </TouchableOpacity>
    </View>
  );

  const keyExtractor = (item: any, idx: number) => item.id ?? String(idx);

  const EmptyState = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="shield-outline" size={60} color="#ccc" />
      <Text style={styles.emptyText}>
        {isLoadingContacts
          ? "Đang tải danh sách đen..."
          : "Danh sách đen trống"}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={blockeds}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListEmptyComponent={<EmptyState />}
        refreshing={Boolean(isFetchingContacts)}
        contentContainerStyle={blockeds.length === 0 ? { flex: 1 } : undefined}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9f9f9" },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { fontSize: 18, color: "#aaa", marginTop: 10 },
  itemContainer: {
    backgroundColor: "white",
    padding: 16,
    marginVertical: 6,
    marginHorizontal: 16,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 1,
  },
  nameText: { fontSize: 16, fontWeight: "600" },
  phoneText: { fontSize: 14, color: "#555", marginTop: 2 },
  unblockButton: {
    backgroundColor: "#34C759",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  unblockButtonText: { color: "white", fontWeight: "bold" },
});
