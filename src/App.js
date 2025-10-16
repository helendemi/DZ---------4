import React from "react";  
import Counter from "./Counter";  
import Timer from "./Timer";
import './styles.css';  
  
export default function App () {
	return (
			<div>
				<div>
          < Counter className />
        </div>
				<div>
          < Timer />
        </div>
				
			</div>
	);
};