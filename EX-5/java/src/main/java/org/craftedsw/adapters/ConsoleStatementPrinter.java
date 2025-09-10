package org.craftedsw.adapters;

import org.craftedsw.domain.StatementLine;
import org.craftedsw.domain.StatementPrinter;
import java.util.List;

public class ConsoleStatementPrinter implements StatementPrinter {
    @Override
    public void print(List<StatementLine> statementLines) {
        System.out.println("date       | credit   | debit    | balance");
        for (StatementLine line : statementLines) {
            System.out.println(line.toString());
        }
    }
}
