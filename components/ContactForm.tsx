// components/ContactForm.tsx
import { ContactFormData, ContactTag } from "@/types";
import { Picker } from "@react-native-picker/picker";
import React from "react";
import { Control, Controller, FieldErrors } from "react-hook-form";
import {
  ActivityIndicator,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export interface ContactFormProps {
  control: Control<ContactFormData>;
  errors: FieldErrors<ContactFormData>;
  onSubmit: () => void;
  isEdit?: boolean;
  submitting?: boolean; // ✅ thêm prop loading
}

const ContactForm: React.FC<ContactFormProps> = ({
  control,
  errors,
  onSubmit,
  isEdit = false,
  submitting = false,
}) => {
  const buttonTitle = isEdit ? "Cập nhật" : "Thêm mới";

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        {/* Name */}
        <Text style={styles.label}>Tên liên hệ</Text>
        <Controller
          control={control}
          name="phone"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              onBlur={onBlur}
              onChangeText={(t) => onChange(t.replace(/\s+/g, ""))} // loại space khi gõ
              value={value}
              placeholder="0xxxxxxxxx hoặc +84xxxxxxxxx"
              keyboardType="phone-pad"
              inputMode="tel"
              autoCorrect={false}
              autoCapitalize="none"
              maxLength={12} // 10 số nội địa, 12 ký tự với +84
              returnKeyType="done"
            />
          )}
        />

        {errors.name && (
          <Text style={styles.errorText}>{errors.name.message}</Text>
        )}

        {/* Phone */}
        <Text style={styles.label}>Số điện thoại</Text>
        <Controller
          control={control}
          name="phone"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              placeholder="0xxxxxxxxx hoặc +84xxxxxxxxx"
              keyboardType="phone-pad"
              autoCorrect={false}
              autoCapitalize="none"
              maxLength={12}
              returnKeyType="done"
            />
          )}
        />
        {errors.phone && (
          <Text style={styles.errorText}>{errors.phone.message}</Text>
        )}

        {/* Tag */}
        <Text style={styles.label}>Thẻ (Tag)</Text>
        <Controller
          control={control}
          name="tag"
          render={({ field: { onChange, value } }) => (
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={value}
                onValueChange={(itemValue) => onChange(itemValue)}
              >
                <Picker.Item label="Gia đình" value={ContactTag.FAMILY} />
                <Picker.Item label="Bạn bè" value={ContactTag.FRIEND} />
                <Picker.Item label="Đồng nghiệp" value={ContactTag.COLLEAGUE} />
                <Picker.Item label="Khác" value={ContactTag.OTHER} />
              </Picker>
            </View>
          )}
        />

        {/* Submit */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            onPress={onSubmit}
            disabled={submitting}
            style={[styles.submitBtn, submitting && styles.submitBtnDisabled]}
          >
            {submitting ? (
              <ActivityIndicator />
            ) : (
              <Text style={styles.submitText}>{buttonTitle}</Text>
            )}
          </TouchableOpacity>
          {/* Hoặc nếu bạn muốn dùng Button thuần:
          <Button title={buttonTitle} onPress={onSubmit} disabled={submitting} />
          */}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default ContactForm;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  label: { fontSize: 16, marginBottom: 8, color: "#333", fontWeight: "500" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    borderRadius: 6,
    marginBottom: 5,
    backgroundColor: "#f9f9f9",
  },
  errorText: { color: "red", marginBottom: 15, fontSize: 12 },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    backgroundColor: "#f9f9f9",
    justifyContent: "center",
    marginBottom: 10,
  },
  buttonContainer: { marginTop: 25 },
  submitBtn: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  submitBtnDisabled: {
    opacity: 0.6,
  },
  submitText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
