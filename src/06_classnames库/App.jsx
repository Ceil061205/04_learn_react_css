import React, { PureComponent } from 'react'
import classNames from 'classnames'

export class App extends PureComponent {
  constructor() {
    super()
    this.state = {
      isA: true,
      isb: false
    }
  }
  render() {
    const {isA, isB} = this.state
    return (
      <div>
        <button onClick={e => {this.setState({isA: !isA})}}>change</button>
        <h2 className={`aaa ${isA ? 'A' : ''}`}>111</h2>
        
        <h2 className={classNames('aaa', {bbb: isB, A: isA})}>1</h2>
      </div>
    )
  }
}

export default App