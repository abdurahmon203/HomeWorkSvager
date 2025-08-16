import { useState } from "react";
import {
  useCheckMutation,
  useDeleteMutation,
  useGetDataQuery,
  useEditMutation,
  useAddMutation,
  useDeleteImageMutation,
} from "./store/services/todo";
import { Button, Modal, Flex, Input } from "antd";

const App = () => {
  const { data, isLoading } = useGetDataQuery("");
  const [checkData] = useCheckMutation();
  const [deleteData] = useDeleteMutation();
  const [editData] = useEditMutation();
  const [addData] = useAddMutation();
  const [deleteImageData] = useDeleteImageMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpen2, setIsModalOpen2] = useState(false);
  const [nameEdit, setNameEdit] = useState("");
  const [desEdit, setDesEdit] = useState("");
  const [idxEdit, setIdx] = useState(0);

  const showModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const showModal2 = () => setIsModalOpen2(true);
  const closeModal2 = () => setIsModalOpen2(false);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <Modal
        title="➕ Add Todo"
        open={isModalOpen2}
        onCancel={closeModal2}
        footer={null}
        className="rounded-lg"
      >
        <form
          onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            const form = e.currentTarget;
            const imageInput = form.elements.namedItem(
              "image"
            ) as HTMLInputElement;
            const nameInput = form.elements.namedItem(
              "name"
            ) as HTMLInputElement;
            const descriptionInput = form.elements.namedItem(
              "description"
            ) as HTMLInputElement;

            const formData = new FormData();
            if (imageInput.files && imageInput.files[0]) {
              formData.append("images", imageInput.files[0]);
            }
            formData.append("name", nameInput.value);
            formData.append("description", descriptionInput.value);

            addData(formData);
            form.reset();
            closeModal2();
          }}
        >
          <Input
            name="name"
            type="text"
            required
            className="!mb-[10px]"
            size="large"
            placeholder="Name..."
          />
          <Input
            name="description"
            type="text"
            required
            className="!mb-[10px]"
            size="large"
            placeholder="Description..."
          />
          <Input
            name="image"
            type="file"
            required
            className="!mb-[10px]"
            size="large"
          />
          <Flex gap="small" justify="end">
            <Button htmlType="submit" type="primary" className="bg-blue-500">
              Save
            </Button>
            <Button onClick={closeModal2} htmlType="button">
              Cancel
            </Button>
          </Flex>
        </form>
      </Modal>

      <Modal
        title={`✏️ Edit: ${nameEdit}`}
        open={isModalOpen}
        onCancel={closeModal}
        footer={null}
        className="rounded-lg"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            editData({
              name: nameEdit,
              description: desEdit,
              id: idxEdit,
            });
            closeModal();
          }}
        >
          <Input
            value={nameEdit}
            onChange={(e) => setNameEdit(e.target.value)}
            className="!mb-[10px]"
            size="large"
            placeholder="Name..."
          />
          <Input
            value={desEdit}
            onChange={(e) => setDesEdit(e.target.value)}
            className="!mb-[10px]"
            size="large"
            placeholder="Description..."
          />
          <Flex gap="small" justify="end">
            <Button htmlType="submit" type="primary" className="bg-blue-500">
              Save
            </Button>
            <Button onClick={closeModal} htmlType="button">
              Cancel
            </Button>
          </Flex>
        </form>
      </Modal>

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Todo List</h1>
          <div className="flex gap-2">
            <Button onClick={showModal2} type="primary" className="bg-blue-500">
              ➕ Add
            </Button>
            <form>
              <Button
                htmlType="submit"
                className="bg-green-500 hover:bg-green-600 text-white rounded-lg"
              >
                🔄 Refresh
              </Button>
            </form>
          </div>
        </div>

        <div className="space-y-4">
          {data?.data?.map((el: any, i: number) => (
            <div
              key={i}
              className="hover:scale-[1.01] transition-transform duration-300 flex flex-col sm:flex-row items-center justify-between bg-gray-50 border border-gray-200 p-4 rounded-lg shadow-sm"
            >
              <div className="flex items-start gap-4">
                {el.images?.map((img: any, idx: number) => (
                  <div className="flex flex-col items-center gap-2">
                    <img
                      key={idx}
                      className="w-20 h-20 rounded-lg border object-cover hover:scale-105 transition-transform duration-200"
                      src={`http://37.27.29.18:8001/images/${img.imageName}`}
                      alt={el.name}
                    />
                    <Button
                      danger
                      size="small"
                      onClick={() => deleteImageData(img.id)}
                      className="rounded-md"
                    >
                      🗑 Image
                    </Button>
                  </div>
                ))}
                <div>
                  <h2 className="text-lg font-semibold text-blue-600 cursor-pointer">{el.name}</h2>
                  <p className="text-gray-600">{el.description}</p>
                  <span
                    onClick={() => checkData(el.id)}
                    className={`mt-2 inline-flex items-center gap-1 cursor-pointer px-3 py-1 text-xs font-medium rounded-full ${
                      el.isCompleted
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {el.isCompleted ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>

              <div className="flex gap-2 mt-3 sm:mt-0">
                <Button
                  onClick={() => {
                    showModal();
                    setNameEdit(el.name);
                    setIdx(el.id);
                    setDesEdit(el.description);
                  }}
                  className="bg-yellow-400 hover:bg-yellow-500 text-white rounded-lg"
                >
                  ✏️ Edit
                </Button>
                <Button
                  onClick={() => deleteData(el.id)}
                  danger
                  className="rounded-lg"
                >
                  🗑 Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
