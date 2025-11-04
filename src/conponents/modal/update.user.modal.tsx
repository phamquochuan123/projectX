import { App, Input, message, Modal, notification } from "antd";
import { useEffect, useState } from "react";
import { updateUserApi } from "../../service/api";

interface IProps {
    openUpdateModal: boolean;
    setopenUpdateModal: (v: boolean) => void;
    fetchUsers: any;
    setDataUpdate: any;
    dataUpdate: {
        id: number;
        name: string;
        email: string
    } | null;
}
const UpdateUserModal = (props: IProps) => {
    // const { notification, message } = App.useApp();
    const {
        openUpdateModal,
        setopenUpdateModal,
        fetchUsers,
        dataUpdate,
        setDataUpdate
    } = props;
    const [email, setEmail] = useState<string>("");
    const [name, setName] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        if (dataUpdate) {
            setName(dataUpdate.name);
            setEmail(dataUpdate.email);
        }
    }, [dataUpdate])
    const handleSubmit = async () => {
        setLoading(true);
        if (dataUpdate) {
            try {
                const res = await updateUserApi(dataUpdate?.id, name, email);
                if (res.data.data) {
                    message.success("Cập nhật user thành công.");
                    setopenUpdateModal(false);
                    setName("");
                    setEmail("");
                    setDataUpdate(null);
                    await fetchUsers();
                }
            } catch (error: any) {
                const m = error?.response?.data?.message ?? "unknow";
                notification.error({
                    message: "có lỗi xảy ra",
                    description: m
                })
            }
        }

        setLoading(false);
    }
    return (
        <Modal
            title="Update a user"
            maskClosable={false}
            open={openUpdateModal}
            onOk={handleSubmit}
            onCancel={() => {
                setopenUpdateModal(false);
                setDataUpdate(null);
            }}
            okText="Save"
            okButtonProps={{
                loading: loading
            }}
        >
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 15 }}>
                <span>Name:</span>
                <Input
                    value={name}
                    onChange={(v) => setName(v.target.value)}
                />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <span>Email:</span>
                <Input
                    value={email}
                    onChange={(v) => setEmail(v.target.value)}
                />
            </div>
        </Modal>
    )
}
export default UpdateUserModal