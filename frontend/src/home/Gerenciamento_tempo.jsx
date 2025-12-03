import './Gerenciamento_tempo.css'

export function Gerenciamento_tempo() {
    return (
        <div className='freelancer-container'>
            {/* Barra de progresso */}
            <div className='progress-bar'>
                <div className='steps'>
                    <div className='step active'>●</div>
                    <div className='step'>●</div>
                    <div className='step'>●</div>
                    <div className='step'>●</div>
                    <div className='step'>●</div>
                </div>
            </div>
            <button className='next-button'>PRÓXIMO</button>

            {/* Seção de comentários */}
            <div className='comentarios-section'>
                <form className='comentarios-form'>
                    <h3>Comentários</h3>
                    <p>---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------</p>
                    <p>Adicione um comentário...</p>
                    <button type='submit'>ENVIAR</button>
                    <p>---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------</p>
                </form>

                <div className='comentarios'>
                    <p><strong>Eu</strong></p>
                    <p>Freelancer falando sobre o projeto qjdbwqemrns qjmcjkwef kqjc kwc wdcw schmcwqkcmqkcmqkcmqkcmqkcmqkcmqkcm</p>
                </div>
                <div className='comentarios'>
                    <p><strong>Eu</strong></p>
                    <p>Freelancer falando sobre o projeto qjdbwqemrns qjmcjkwef kqjc kwc wdcw schmcwqkcmqkcmqkcmqkcmqkcmqkcmqkcm</p>
                </div>
                <div className='comentarios'>
                    <p><strong>Eu</strong></p>
                    <p>Freelancer falando sobre o projeto qjdbwqemrns qjmcjkwef kqjc kwc wdcw schmcwqkcmqkcmqkcmqkcmqkcmqkcmqkcm</p>
                </div>
            </div>
        </div>
    )
}
