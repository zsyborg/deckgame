import css from './app-preloader.module.css'

export function AppPreloader() {
  return (
    <div className={css['container']}>
      <div className={css['content']}>
        <h1 className={css['text']}>Loading Battleground...</h1>
        <div className={css['spinner']}>
          <div className={css['spinner-ring']}></div>
          <div className={css['spinner-ring']}></div>
          <div className={css['spinner-ring']}></div>
          <div className={css['spinner-ring']}></div>
        </div>
      </div>
    </div>
  )
}
