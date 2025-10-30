import {
  createContact,
  deleteContactById,
  detailContactById,
  getAllBlockedContacts,
  getAllContacts,
  toggleContactById,
  updateContactById,
} from "@/api/contact.apis";
import { ContactFormData } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// Query Keys chuẩn v5
const CONTACT_KEYS = {
  all: ["contacts"] as const,
  list: (type: "connected" | "blocked") => ["contacts", type] as const,
  detail: (id: number) => ["contacts", "detail", id] as const,
} as const;

type UpdateVars = { id: number; payload: ContactFormData };

export const useContact = () => {
  const queryClient = useQueryClient();

  // Danh sách connected
  const connectedQ = useQuery({
    queryKey: CONTACT_KEYS.list("connected"),
    queryFn: getAllContacts,
  });

  // Danh sách blocked
  const blockedQ = useQuery({
    queryKey: CONTACT_KEYS.list("blocked"),
    queryFn: getAllBlockedContacts,
  });

  // Hàm tạo query detail theo id (gọi trong component)
  const useContactDetail = (id: number | undefined) =>
    useQuery({
      queryKey: id ? CONTACT_KEYS.detail(id) : CONTACT_KEYS.detail(-1),
      queryFn: () => detailContactById(id as number),
      enabled: !!id,
    });

  // Tạo contact
  const createM = useMutation({
    mutationFn: (payload: ContactFormData) => createContact(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: CONTACT_KEYS.list("connected"),
      });
    },
  });

  // Cập nhật contact theo id
  const updateM = useMutation({
    mutationFn: ({ id, payload }: UpdateVars) => updateContactById(id, payload),
    onSuccess: (_res, vars) => {
      // refresh detail + 2 list vì có thể ảnh hưởng hiển thị
      queryClient.invalidateQueries({ queryKey: CONTACT_KEYS.detail(vars.id) });
      queryClient.invalidateQueries({
        queryKey: CONTACT_KEYS.list("connected"),
      });
      queryClient.invalidateQueries({ queryKey: CONTACT_KEYS.list("blocked") });
    },
  });

  // Xóa contact
  const deleteM = useMutation({
    mutationFn: (id: number) => deleteContactById(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: CONTACT_KEYS.list("connected"),
      });
      queryClient.invalidateQueries({ queryKey: CONTACT_KEYS.list("blocked") });
    },
  });

  // Toggle block/unblock
  const toggleBlockM = useMutation({
    mutationFn: (id: number) => toggleContactById(id),
    onSuccess: (_res, _id) => {
      // thay đổi giữa 2 list
      queryClient.invalidateQueries({
        queryKey: CONTACT_KEYS.list("connected"),
      });
      queryClient.invalidateQueries({ queryKey: CONTACT_KEYS.list("blocked") });
    },
  });

  return {
    // data
    connecteds: connectedQ.data,
    blockeds: blockedQ.data,

    // states
    isLoadingContacts: connectedQ.isLoading || blockedQ.isLoading,
    isFetchingContacts: connectedQ.isFetching || blockedQ.isFetching,
    isErrorContacts: connectedQ.isError || blockedQ.isError,

    // detail (hook con)
    useContactDetail,

    // mutations
    createContact: createM.mutate,
    createContactAsync: createM.mutateAsync,

    updateContact: updateM.mutate,
    updateContactAsync: updateM.mutateAsync,

    deleteContact: deleteM.mutate,
    deleteContactAsync: deleteM.mutateAsync,

    toggleBlock: toggleBlockM.mutate,
    toggleBlockAsync: toggleBlockM.mutateAsync,

    // mutation states tiện dùng
    creating: createM.isPending,
    updating: updateM.isPending,
    deleting: deleteM.isPending,
    toggling: toggleBlockM.isPending,
  };
};
