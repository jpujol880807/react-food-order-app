import { useEffect, useState } from "react";
import MealItem from "./MealItem";
import useHttp from "../hooks/useHttp";
import ErrorComponent from "./ErrorComponent";

const requestConfig = {
    method: 'GET'
};

export default function Meals() {
    const { data: meals, error, loading } = useHttp("http://localhost:3000/meals", requestConfig, []);

    if (loading) {
        return <p className="center">Loading...</p>;
    }

    if (error) {
        return <ErrorComponent title="Failed to fetch meals" message={error} />;
    }

    return (
        <ul id="meals">
            {meals.map((meal) => (
                <MealItem key={meal.id} meal={meal} />
            ))}
        </ul>
    );
}
       