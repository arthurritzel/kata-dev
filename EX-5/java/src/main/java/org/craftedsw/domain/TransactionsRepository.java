package org.craftedsw.domain;

import java.util.List;

public interface TransactionsRepository {
    void add(Transaction transaction);
    List<Transaction> all();
}
