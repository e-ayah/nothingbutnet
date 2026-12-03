import {View, Text} from "react-native";

type AngleCardProps = {
    name: string;
    value: number | null;
    min: number;
    max: number;
    status: "good" | "needs_work";
};

// Chrome theme: frosted-glass card; status shown by the number's color
const STATUS_BG = {
    good: "bg-surface border-t border-white/[0.08]",
    needs_work: "bg-surface border-t border-white/[0.08]",
};
const STATUS_TEXT = {
    good: "text-success",
    needs_work: "text-warning",
};

export default function AngleCard({name, value, min, max, status}: AngleCardProps) {
    const measured = value !== null;
    return (<View className={`${STATUS_BG[status]} max-w-[360px] p-4 mb-4 rounded-[15px]`}>
        <Text className="text-accent text-center font-semibold text-[23px]">{name}</Text>
        <Text className={`${STATUS_TEXT[status]} text-center font-display text-[28px] my-1`}>{measured ? <>{value}<Text className="font-sans">°</Text></> : "—"}</Text>
        {measured ? (<Text className="text-accent text-center text-[19px]">{`Optimal ${min}–${max}°`}</Text>) : (<Text className="text-accent text-center text-[19px]">Couldn't measure</Text>)}
    </View>
  );
}