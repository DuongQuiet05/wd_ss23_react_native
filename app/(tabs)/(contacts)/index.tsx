// app/(tabs)/(contacts)/index.tsx
import { useContact } from "@/hooks/contact.hooks";
import { styles } from "@/styles/contact.connected.style";
import { getTagColor, processContacts } from "@/utils/contact.display";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useNavigation, useRouter } from "expo-router";
import React, { useCallback, useLayoutEffect, useMemo, useState } from "react";
import {
  Button,
  ListRenderItem,
  Modal,
  Pressable,
  SectionList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Contact } from "../../../types";

export default function ContactListScreen() {
  const navigation = useNavigation();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedContactId, setSelectedContactId] = useState<string | null>(
    null
  );

  const { connecteds = [], deleteContact, isLoadingContacts } = useContact();

  // Chuẩn hoá data (vẫn giữ kiểu Contact)
  const contacts: Contact[] = useMemo(
    () => (Array.isArray(connecteds) ? connecteds : []),
    [connecteds]
  );

  // Giả lập refresh khi quay lại tab
  const [refresh, setRefresh] = React.useState(0);
  useFocusEffect(
    React.useCallback(() => {
      setRefresh((r) => r + 1);
    }, [])
  );

  // Luôn truyền fallback để processContacts không nhận undefined
  const contactSections = useMemo(
    () => processContacts(contacts ?? [], searchQuery ?? ""),
    [contacts, searchQuery, refresh]
  );

  // Thêm nút "Thêm mới" (+) vào header
  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: "Danh bạ",
      headerRight: () => (
        <TouchableOpacity onPress={() => router.push("/(tabs)/(contacts)/add")}>
          <Ionicons
            name="add-circle"
            size={30}
            color="#007AFF"
            style={{ marginRight: 15 }}
          />
        </TouchableOpacity>
      ),
    });
  }, [navigation, router]);

  // --- UI handlers ---
  const openDeleteModal = (id: string) => {
    setSelectedContactId(id);
    setModalVisible(true);
  };

  const handleDelete = () => {
    if (selectedContactId) {
      deleteContact(Number(selectedContactId), {
        onSuccess: () => {
          setModalVisible(false);
          setSelectedContactId(null);
        },
        onError: () => {
          setModalVisible(false);
          setSelectedContactId(null);
        },
      });
    } else {
      setModalVisible(false);
    }
  };

  // Memo hoá renderItem tránh re-render
  const renderContactItem: ListRenderItem<Contact> = useCallback(
    ({ item }) => (
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={() =>
          router.push({
            pathname: "/(tabs)/(contacts)/[id]",
            params: { id: String(item.id) },
          })
        }
      >
        <View style={styles.itemInfo}>
          <Text style={styles.itemName}>{item.name}</Text>
          <Text style={styles.itemPhone}>{item.phone}</Text>
          <View style={styles.tagContainer}>
            <Text
              style={[
                styles.itemTag,
                {
                  color: getTagColor(item.tag),
                  borderColor: getTagColor(item.tag),
                },
              ]}
            >
              {item.tag}
            </Text>
          </View>
        </View>
        <View style={styles.itemActions}>
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/(tabs)/(contacts)/edit",
                params: { id: item.id },
              })
            }
          >
            <Ionicons name="pencil" size={24} color="#007AFF" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => openDeleteModal(item.id)}
            style={{ marginLeft: 15 }}
          >
            <Ionicons name="trash" size={24} color="#FF3B30" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    ),
    [router]
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Thanh tìm kiếm */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search"
          size={20}
          color="#8E8E93"
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm kiếm theo tên hoặc SĐT..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoCorrect={false}
          autoCapitalize="none"
        />
      </View>

      <SectionList
        sections={contactSections}
        keyExtractor={(item, idx) => item.id ?? String(idx)}
        renderItem={renderContactItem}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionHeader}>{title}</Text>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="people-outline" size={50} color="#ccc" />
            <Text style={styles.emptyText}>
              {isLoadingContacts ? "Đang tải danh bạ..." : "Danh bạ trống"}
            </Text>
          </View>
        }
        stickySectionHeadersEnabled
      />

      {/* Modal xác nhận xóa */}
      <Modal
        animationType="slide"
        transparent
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>
              Bạn có chắc chắn muốn xóa liên hệ này?
            </Text>
            <View style={styles.modalButtons}>
              <Button title="Hủy" onPress={() => setModalVisible(false)} />
              <Pressable style={styles.deleteButton} onPress={handleDelete}>
                <Text style={styles.deleteButtonText}>Xóa</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
