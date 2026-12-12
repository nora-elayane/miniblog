import { Component } from "react";
import "/src/style/Header.css";

export default function Header({ titre, sousTitre }) {
  return (
    <header className="header">
      <h1>{titre}</h1>
      {sousTitre && <p>{sousTitre}</p>}
    </header>
  );
}

// class Header extends Component {
//   constructor(props) {
//     super(props);
//   }

//   render() {
//     return (
//       <>
//         <h1>{this.props.titre}</h1>
//         {tihs.props.sousTitre && <p>{this.props.sousTitre}</p>}
//       </>
//     );
//   }
// }
