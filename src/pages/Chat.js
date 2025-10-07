import "../styles/components/pages/_chat.scss"

const ChatIA = () => {
  return (
    <div className='container-chat'>
      <div className='welcome-chat'>
        <h1 className='title-welcome'>Habla con los datos</h1>
        <p>En esta sección podrás realizarle preguntas puntuales a la IA sobre los datos que tenemos compilados.</p>
      </div>
      <div className='content-input'>
        <input type="text" className="input-chat"></input>
        <button>Enviar</button>
      </div>
    </div>
  );
};

export default ChatIA;