import styles from "./staff.module.css";
import StaffItem from "./StaffItem";

const staffMembers = [
    { src: "/img/staff/bertelli.jpg", name: "Sophie", role: "Fashion Designer" },
    { src: "/img/staff/george.jpg", name: "George", role: "Marketing Specialist" },
    { src: "/img/staff/cesar.jpg", name: "Cesar", role: "Sales Associate" },
    { src: "/img/staff/andrew.jpg", name: "Andrew", role: "Web Developer" },
];

const Staff = () => {
    return (
        <div className={styles.staff}>
            <h3 className={styles.staff__title}>Meet <span>Our Staff
                <svg>
                    <use href="./img/icons.svg#shape"></use>
                </svg>
            </span>
            </h3>
            <div>
                {staffMembers.map((member, index) => (
                    <StaffItem key={index} member={member} styles={styles} />
                ))}
            </div>
        </div>
    );
};
export default Staff;