import React from "react";
import flower from "../img/flower.jpg";
import person from "../img/person.jpg";
import Edit from "../img/edit.png";
import Delete from "../img/delete.png";
import { Link } from "react-router-dom";
import Menu from "../components/Menu.jsx";
const Single = () => {
  return (
    <div className="single">
      <div className="content">
        <img src={flower} alt="" />
        <div className="user">
          <img src={person} alt="" />
          <div className="info">
            <span>Fitsum</span>
            <p>Posted 2 days ago</p>
          </div>
          <div className="edit">
            <Link to={`/write?edit=2`}>
              <img src={Edit} alt="" />
            </Link>

            <img src={Delete} alt="" />
          </div>
        </div>
        <h1>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem eius
        </h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae
          deleniti, nesciunt fuga natus excepturi qui sint sed mollitia aliquam!
          Odit sed assumenda corrupti incidunt qui magnam vel iusto voluptates!
          Quae? Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae
          deleniti, nesciunt fuga natus excepturi qui sint sed mollitia aliquam!
          Odit sed assumenda corrupti incidunt qui magnam vel iusto voluptates!
          Quae? Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae
          deleniti, nesciunt fuga natus excepturi qui sint sed mollitia aliquam!
          Odit sed assumenda corrupti incidunt qui magnam vel iusto voluptates!
          Quae?
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae
            deleniti, nesciunt fuga natus excepturi qui sint sed mollitia
            aliquam! Odit sed assumenda corrupti incidunt qui magnam vel iusto
            voluptates! Quae? Lorem ipsum dolor sit amet, consectetur
            adipisicing elit. Neque, sequi asperiores! Consectetur repellendus
            qui, dolore aut molestias corporis in cum voluptatem eos excepturi.
            Inventore ab fugit ducimus modi nobis qui! Lorem ipsum dolor, sit
            amet consectetur adipisicing elit. Nihil expedita quia, voluptatum
            nulla molestias ipsum minus? Quam, eum iusto autem harum laborum hic
            assumenda error dolorem quas, sint culpa velit? Lorem, ipsum dolor
            sit amet consectetur adipisicing elit. Blanditiis explicabo animi
            odit obcaecati pariatur itaque veniam laudantium. Earum atque
            aliquam consequuntur, dicta blanditiis ipsum, voluptas deleniti
            magni labore hic repellendus.
          </p>
        </p>
      </div>
      <Menu />
    </div>
  );
};

export default Single;
