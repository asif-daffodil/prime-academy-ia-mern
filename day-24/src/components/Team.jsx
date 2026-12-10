import putin from "../assets/images/putin.webp"
import jingoing from "../assets/images/jingoing.jpeg"
import jonun from "../assets/images/kimjonun.jpeg"


const Team = () => {
    return (
        <div className="container mx-auto my-10">
            <h1 className="text-6xl text-center mb-5">Our Team</h1>
            <div className="grid md:grid-cols-3">
                <div className="card bg-base-100 w-96 shadow-sm">
                    <figure>
                        <img
                            src={putin}
                            alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Putin</h2>
                        <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                        <div className="aura w-max">
                            <button className="btn btn-primary">Read more</button>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-100 w-96 shadow-sm">
                    <figure>
                        <img
                            src={jingoing}
                            alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Xi Jingping</h2>
                        <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                        <div className="aura w-max">
                            <button className="btn btn-primary">Read more</button>
                        </div>
                    </div>
                </div>
                <div className="card bg-base-100 w-96 shadow-sm">
                    <figure>
                        <img
                            src={jonun}
                            alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">Kim Jong-un</h2>
                        <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                        <div className="aura w-max">
                            <button className="btn btn-primary">Read more</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Team;