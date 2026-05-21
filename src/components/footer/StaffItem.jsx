const StaffItem = ({ member, styles }) => {
    return (
        <div className={styles.staff__item}>
            <div className={styles.staff__img}>
                <img src={member.src} alt={member.name} />
            </div>
            <h3 className={styles.staff__name}>{member.name}</h3>
            <p className={styles.staff__role}>{member.role}</p>
        </div>
    );
};

export default StaffItem;
