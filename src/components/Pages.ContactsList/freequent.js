import { Util } from "../../util";
import { Section_Container } from "../Section.Container";
type  Props ={

}

const Frequent = ({item, index}) => {
  const showData = Util.Functions.GetTransactionListData(item);
  return (
    <Section_Container
      style={{marginHorizontal: index === 1 ? 16 : 0}}
      actions={actionsList(item, index)}
      title={showData.title}
      status={showData.subTitle}
      amount={showData.amount}
      currency={showData.currency}
      icon={{
        type: showData.logoType,
        bg: showData.icon?.bg,
        label: showData.title,
        icon: {name: showData.icon?.icon, color: showData.icon?.color},
      }}
    />
  );
};

export default Frequent
