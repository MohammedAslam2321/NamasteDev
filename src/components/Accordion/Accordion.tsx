import { useState } from "react";
import type { AccordionProps } from "./Accordion.types";
import "./Accordion.css";
import { ChevronDown, ChevronUp } from "lucide-react";

const Accordion = ({ items }: AccordionProps) => {
  const [openId, setOpenId] = useState<number | null>(null);

  const hanldeToggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return !items || items.length == 0 ? (
    "No items available"
  ) : (
    <div className="accordion">
      {items.map((item) => (
        <div key={item.id} className="accordion-item">
          <button
            className="accordion-title"
            onClick={() => hanldeToggle(item.id)}
          >
            {item.title}
            {openId === item.id ? <ChevronUp /> : <ChevronDown />}
          </button>
          {openId === item.id && (
            <div className="accordion-content">
              <p>{item.content}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
