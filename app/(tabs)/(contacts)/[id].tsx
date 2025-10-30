import { useContact } from "@/hooks/contact.hooks";
import { ContactStatus } from "@/types";
import { getTagColor } from "@/utils/contact.display";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { Alert, StyleSheet, Switch, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ContactDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const numericId = Number(id);

  // Hook tổng và hook detail
  const { useContactDetail, toggleBlock } = useContact();
  const {
    data: contact,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useContactDetail(numericId);

  const isBlockedFromServer = useMemo(
    () => (contact ? contact.status === ContactStatus.BLOCKED : false),
    [contact]
  );
  const [isBlocked, setIsBlocked] = useState<boolean>(isBlockedFromServer);

  // Đồng bộ khi server data thay đổi
  useEffect(() => {
    setIsBlocked(isBlockedFromServer);
  }, [isBlockedFromServer]);

  const onToggleSwitch = () => {
    if (!contact) return;

    const next = !isBlocked;
    setIsBlocked(next); // update UI ngay

    toggleBlock(Number(contact.id), {
      onSuccess: () => {
        Alert.alert(
          next ? "Đã chặn" : "Đã bỏ chặn",
          `${contact.name} đã được ${
            next ? "thêm vào" : "xóa khỏi"
          } danh sách đen.`
        );
        // dữ liệu list/detail sẽ được invalidate trong hook
      },
      onError: () => {
        // revert UI nếu lỗi
        setIsBlocked(!next);
        Alert.alert("Lỗi", "Thao tác không thành công. Vui lòng thử lại.");
      },
    });
  };

  if (isLoading || isFetching) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.infoText}>Đang tải chi tiết liên hệ...</Text>
      </SafeAreaView>
    );
  }

  if (isError || !contact) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Không tìm thấy liên hệ.</Text>
      </SafeAreaView>
    );
  }

  const firstChar = (contact.name?.trim?.()?.[0] || "?").toUpperCase();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{firstChar}</Text>
        </View>

        <Text style={styles.name}>{contact.name}</Text>
        <Text style={styles.phone}>{contact.phone}</Text>

        <Text
          style={[
            styles.tag,
            {
              color: getTagColor(contact.tag),
              borderColor: getTagColor(contact.tag),
            },
          ]}
        >
          {contact.tag}
        </Text>

        <View style={styles.divider} />

        <View style={styles.blockRow}>
          <Text style={styles.blockLabel}>Chặn liên hệ này</Text>
          <Switch
            trackColor={{ false: "#767577", true: "#FF3B30" }}
            thumbColor={"#f4f3f4"}
            onValueChange={onToggleSwitch}
            value={isBlocked}
          />
        </View>
        <Text style={styles.blockDescription}>
          Các cuộc gọi và tin nhắn từ số này sẽ bị chặn và không thông báo cho
          bạn.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  content: { padding: 20, alignItems: "center" },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  avatarText: { fontSize: 48, color: "white", fontWeight: "300" },
  name: { fontSize: 26, fontWeight: "600", marginBottom: 5 },
  phone: { fontSize: 20, color: "#555", marginBottom: 15 },
  tag: {
    fontSize: 14,
    fontWeight: "500",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderWidth: 1,
    borderRadius: 10,
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    width: "100%",
    marginVertical: 30,
  },
  blockRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  blockLabel: { fontSize: 16, fontWeight: "500" },
  blockDescription: {
    fontSize: 13,
    color: "#8E8E93",
    marginTop: 8,
    width: "100%",
  },
  infoText: { textAlign: "center", marginTop: 50, fontSize: 16, color: "#666" },
  errorText: { textAlign: "center", marginTop: 50, fontSize: 18, color: "red" },
});
