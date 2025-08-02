const MODAL_ID = {
	ARCHIVE: "ARCHIVE",
	GALLERY: "GALLERY",
	BOOK: "BOOK",
} as const;

export type TypeModalId = (typeof MODAL_ID)[keyof typeof MODAL_ID];

export type ModalStore = {
	modals: Record<TypeModalId, boolean>;
	openModal: (id: TypeModalId) => void;
	closeModal: (id: TypeModalId) => void;
	isOpen: (id: TypeModalId) => boolean;
};
