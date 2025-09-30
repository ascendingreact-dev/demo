import React from 'react';
import Dropdown from 'react-bootstrap/Dropdown';
import 'bootstrap/dist/css/bootstrap.min.css';

function TDropdown() {
  return (
    <Dropdown>
      <Dropdown.Toggle variant="success" id="dropdown-basic">
        Dropdown Button
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item href="#/action-1">Action 1</Dropdown.Item>
        <Dropdown.Item href="#/action-2">Action 2</Dropdown.Item>
        
        {/* Nested Dropdown */}
        <Dropdown drop="end">
          <Dropdown.Toggle as="div" className="dropdown-item">
            Nested Dropdown
          </Dropdown.Toggle>

          <Dropdown.Menu>
            <Dropdown.Item href="#/nested-action-1">Nested Action 1</Dropdown.Item>
            <Dropdown.Item href="#/nested-action-2">Nested Action 2</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
        
        <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default TDropdown;
