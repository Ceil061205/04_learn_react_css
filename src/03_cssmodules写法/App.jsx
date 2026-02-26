import React, { PureComponent } from 'react'
import styleA from './App.modules.css'
// 全局的css
export class App extends PureComponent {
  render() {
    return (
      <div>
        <h2 className={styleA.title}>1111</h2>
      </div>
    )
  }
}

export default App