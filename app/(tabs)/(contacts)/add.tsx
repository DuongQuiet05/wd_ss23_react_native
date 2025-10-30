// app/(tabs)/(contacts)/add.tsx
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "expo-router";
import React from "react";
import { useForm } from "react-hook-form";
import { Alert } from "react-native";
import * as yup from "yup";

import ContactForm from "@/components/ContactForm";
import { useContact } from "@/hooks/contact.hooks";
import { ContactFormData, ContactTag } from "@/types";

// 0|+84 + đầu số 3/5/7/8/9 + 8 số
const phoneRegExp = /^(0|\+84)(3|5|7|8|9)\d{8}$/;

const schema = yup.object({
  name: yup
    .string()
    .required("Tên là bắt buộc")
    .min(3, "Tên phải có ít nhất 3 ký tự"),
  phone: yup
    .string()
    .required("SĐT là bắt buộc")
    .matches(phoneRegExp, "Số điện thoại không hợp lệ"),
  tag: yup
    .mixed<ContactTag>()
    .oneOf(Object.values(ContactTag), "Tag không hợp lệ")
    .required("Tag là bắt buộc"),
});

export default function AddContactScreen() {
  const router = useRouter();
  const { createContactAsync, creating } = useContact();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: yupResolver(schema),
    defaultValues: { name: "", phone: "", tag: ContactTag.FRIEND },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit = async (data: ContactFormData) => {
    if (creating) return; // tránh double tap
    const payload: ContactFormData = {
      name: data.name.trim(),
      phone: data.phone.trim(),
      tag: data.tag,
    };

    try {
      await createContactAsync(payload);
      reset();
      router.back();
    } catch (err: unknown) {
      console.error("Create contact error:", err);
      const msg =
        err && typeof err === "object" && "message" in err
          ? String((err as any).message)
          : "Không tạo được liên hệ. Thử lại nhé.";
      Alert.alert("Lỗi", msg);
    }
  };

  return (
    <ContactForm
      control={control}
      errors={errors}
      onSubmit={handleSubmit(onSubmit)}
      submitting={creating} // nếu ContactFormProps chưa có, bỏ dòng này hoặc thêm prop vào ContactFormProps
    />
  );
}
