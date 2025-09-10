package org.craftedsw.adapters;

import org.craftedsw.domain.TransactionsRepository;
import org.craftedsw.domain.Transaction;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public class InMemoryTransactionsRepository implements TransactionsRepository {
    private final List<Transaction> transactions = new ArrayList<>();

    @Override
    public void add(Transaction transaction) {
        transactions.add(transaction);
    }

    @Override
    public List<Transaction> all() {
        return Collections.unmodifiableList(transactions);
    }
}
