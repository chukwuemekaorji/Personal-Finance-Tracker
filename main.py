import pandas as pd
from pathlib import Path
import json
import webbrowser

# Paths
data_path = Path("data/transactions.csv")
template_path = Path("templates/report_template.html")
output_path = Path("output/report.html")

# Check template exists
if not template_path.exists():
    raise FileNotFoundError(f"Template not found: {template_path}")

# Load data
df = pd.read_csv(data_path)

# Totals
total_income = df[df['Type'] == 'Income']['Amount'].sum()
total_expenses = df[df['Type'] == 'Expense']['Amount'].sum()

# Expenses by category
expense_df = df[df['Type'] == 'Expense']
category_summary = expense_df.groupby('Category')['Amount'].sum()
categories = list(category_summary.index)
category_amounts = list(category_summary.values)

# Load HTML template
with open(template_path, 'r', encoding='utf-8') as f:
    html = f.read()

# Inject data safely using JSON
html = html.replace("{{total_income}}", str(total_income))
html = html.replace("{{total_expenses}}", str(total_expenses))
html = html.replace("{{categories}}", json.dumps(categories))
html = html.replace("{{category_amounts}}", json.dumps(category_amounts))

# Save output
output_path.parent.mkdir(exist_ok=True)
with open(output_path, 'w', encoding='utf-8') as f:
    f.write(html)

print(f"Report generated: {output_path.resolve()}")

# Open automatically
webbrowser.open(output_path.resolve().as_uri())
