let transactions =
JSON.parse(localStorage.getItem("transactions")) || [];

const transactionList =
document.getElementById("transactionList");

const balance =
document.getElementById("balance");

const income =
document.getElementById("income");

const expense =
document.getElementById("expense");

function saveTransactions()
{
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function updateSummary()
{
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(transaction =>
    {
        if(transaction.type === "income")
        {
            totalIncome += transaction.amount;
        }
        else
        {
            totalExpense += transaction.amount;
        }
    });

    income.innerText =
    "₹" + totalIncome.toFixed(2);

    expense.innerText =
    "₹" + totalExpense.toFixed(2);

    balance.innerText =
    "₹" + (totalIncome - totalExpense).toFixed(2);
}

function displayTransactions()
{
    transactionList.innerHTML = "";

    transactions.forEach((transaction,index) =>
    {
        const li =
        document.createElement("li");

        li.innerHTML = `
            <div class="transaction-info">

                <strong>
                    ${transaction.description}
                </strong>

                <span class="transaction-type">
                    ${transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                </span>

            </div>

            <span class="${
                transaction.type === "income"
                ?
                "amount-income"
                :
                "amount-expense"
            }">

                ${
                    transaction.type === "income"
                    ?
                    "+"
                    :
                    "-"
                }

                ₹${transaction.amount.toFixed(2)}

            </span>

            <button
                class="delete-btn"
                onclick="deleteTransaction(${index})"
            >
                Delete
            </button>
        `;

        transactionList.appendChild(li);
    });

    updateSummary();
}

function addTransaction()
{
    const description =
    document
    .getElementById("description")
    .value
    .trim();

    const amount =
    parseFloat(
        document
        .getElementById("amount")
        .value
    );

    const type =
    document
    .getElementById("type")
    .value;

    if(description === "")
    {
        alert("Please enter a description.");
        return;
    }

    if(isNaN(amount) || amount <= 0)
    {
        alert("Please enter a valid amount.");
        return;
    }

    transactions.push({
        description,
        amount,
        type
    });

    saveTransactions();

    displayTransactions();

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";
}

function deleteTransaction(index)
{
    if(confirm("Delete this transaction?"))
    {
        transactions.splice(index,1);

        saveTransactions();

        displayTransactions();
    }
}

displayTransactions();