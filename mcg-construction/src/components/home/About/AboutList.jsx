
export const AboutList = ({aboutLists}) => {
  return (
    <ul className="grid grid-cols-2 gap-4 ">
        {
            aboutLists.map((about) => {
                return(
                    <li className="flex gap-2 mb-2">
                        {about.icon}
                        <span className="text-sm font-semibold">{about.text}</span>
                    </li>
                )
            })
        }
    </ul>
  );
};