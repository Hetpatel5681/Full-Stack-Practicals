import React from "react";
import Modal from "react-modal";
import ReactPlayer from "react-player";

Modal.setAppElement("#root");

function ModalTrailer({ isOpen, onClose, title }) {
    return (
        <Modal isOpen={isOpen} onRequestClose={onClose} style={modalStyle}>
            <button onClick={onClose} style={btnStyle}>X</button>
            <h2>{title} Trailer</h2>
            <ReactPlayer
                url={`https://www.youtube.com/results?search_query=${title} trailer`}
                width="100%"
                height="400px"
                controls
            />
        </Modal>
    );
}

export default ModalTrailer;

const modalStyle = {
    content: {
        background: "black",
        color: "white",
        inset: "10% 20%",
    },
};

const btnStyle = {
    position: "absolute",
    top: 10,
    right: 10,
    background: "red",
    color: "white",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer",
};
