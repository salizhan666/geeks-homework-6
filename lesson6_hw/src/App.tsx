import { useState } from 'react'
import { ShoppingBag, Truck, ShieldCheck } from 'lucide-react'
import './App.css'

function App() {
  const [inCart, setInCart] = useState(false)

  return (
    <>
      <header>
        <a className="logo" href="#product" aria-label="Snaply — к камере Instax Mini 12">
          <img src="/snaply.svg" alt="" width="36" height="34" />
          Snaply
        </a>
        <a href="#specs">Характеристики</a>
      </header>

      <main>
        <article id="product">
          <img
            className="camera"
            src="/instax/lilac-2.png"
            alt="Сиреневая камера Fujifilm Instax Mini 12 с выдвинутым объективом"
            width="1400"
            height="1400"
          />

          <div>
            <p className="brand">Fujifilm</p>
            <h1>Instax Mini 12</h1>
            <p>
              Камера моментальной печати сама подбирает экспозицию.
              А зеркальце рядом с объективом помогает сделать селфи.
            </p>
            <p className="price">8 490 ₽</p>
            <button type="button" onClick={() => setInCart(!inCart)}>
              <ShoppingBag aria-hidden="true" />
              {inCart ? 'Убрать Instax Mini 12 из корзины' : 'Добавить Instax Mini 12 в корзину'}
            </button>
            <aside aria-label="Условия покупки">
              <span><Truck aria-hidden="true" /> Бесплатная доставка</span>
              <span><ShieldCheck aria-hidden="true" /> Гарантия 1 год</span>
            </aside>
          </div>
        </article>

        <section id="specs">
          <h2>Характеристики</h2>
          <dl>
            <div><dt>Тип плёнки</dt><dd>Instax Mini</dd></div>
            <div><dt>Размер снимка</dt><dd>86 × 54 мм</dd></div>
            <div><dt>Время проявки</dt><dd>Около 90 секунд</dd></div>
            <div><dt>Вес без плёнки и батареек</dt><dd>306 г</dd></div>
          </dl>
        </section>
      </main>

      <footer>© 2026 Snaply</footer>
    </>
  )
}

export default App
