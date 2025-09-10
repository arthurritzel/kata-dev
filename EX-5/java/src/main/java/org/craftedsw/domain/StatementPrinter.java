package org.craftedsw.domain;

import java.util.List;

public interface StatementPrinter {
    void print(List<StatementLine> statementLines);
}
