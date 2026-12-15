from pathlib import Path

import pandas as pd
from sklearn.model_selection import train_test_split


def main() -> None:
    project_root = Path(__file__).resolve().parent.parent
    raw_path = project_root / "data" / "raw" / "WA_Fn-UseC_-Telco-Customer-Churn.csv"
    processed_dir = project_root / "data" / "processed"
    processed_dir.mkdir(parents=True, exist_ok=True)

    df = pd.read_csv(raw_path)
    print(f"تم تحميل البيانات بنجاح: {df.shape[0]} صف و {df.shape[1]} عمود.")

    df["TotalCharges"] = pd.to_numeric(df["TotalCharges"], errors="coerce")
    missing_total = df["TotalCharges"].isna().sum()
    if missing_total > 0:
        df["TotalCharges"] = df["TotalCharges"].fillna(0.0)
        print(f"تمت معالجة {missing_total} قيمة مفقودة في TotalCharges.")

    if df["Churn"].dtype == object:
        df["Churn"] = df["Churn"].map({"No": 0, "Yes": 1})

    if "customerID" in df.columns:
        df = df.drop(columns=["customerID"])

    df.to_csv(processed_dir / "telco_churn_cleaned.csv", index=False)

    train_df, temp_df = train_test_split(
        df,
        test_size=0.30,
        random_state=42,
        stratify=df["Churn"],
    )
    val_df, test_df = train_test_split(
        temp_df,
        test_size=0.50,
        random_state=42,
        stratify=temp_df["Churn"],
    )

    train_df.to_csv(processed_dir / "train.csv", index=False)
    val_df.to_csv(processed_dir / "val.csv", index=False)
    test_df.to_csv(processed_dir / "test.csv", index=False)

    print(
        f"تم التقسيم وحفظ الملفات في {processed_dir}:\n"
        f"  - train.csv: {len(train_df)} صف\n"
        f"  - val.csv:   {len(val_df)} صف\n"
        f"  - test.csv:  {len(test_df)} صف"
    )


if __name__ == "__main__":
    main()
